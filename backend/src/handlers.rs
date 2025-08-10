use actix_web::{web, HttpResponse, Result};
use crate::models::{
    ApiResponse, TransferRequest, MintRequest, BurnRequest, User, Transaction, 
    TransactionType, UserStats, SearchRequest
};
use crate::state::AppState;
use uuid::Uuid;
use chrono::Utc;

const INITIAL_GRANT: u64 = 100;

pub async fn health_check() -> Result<HttpResponse> {
    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "Fungible Token Backend is running!",
        "OK"
    )))
}

pub async fn get_token_info(data: web::Data<AppState>) -> Result<HttpResponse> {
    let state = data.token_state.lock().unwrap();
    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "Token info retrieved successfully",
        &state.info
    )))
}

pub async fn register_user(
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let mut state = data.token_state.lock().unwrap();

    let new_user_id = Uuid::new_v4().to_string();
    let grant_amount = INITIAL_GRANT;

    let creator_id = state.info.creator_id.clone();
    let creator_balance = *state.balances.get(&creator_id).unwrap_or(&0);

    if creator_balance < grant_amount {
        return Ok(HttpResponse::BadRequest().json(ApiResponse::<()>::error(
            "Insufficient faucet funds from creator"
        )));
    }

    // Deduct from creator and assign to new user
    state.balances.insert(creator_id.clone(), creator_balance - grant_amount);
    state.balances.insert(new_user_id.clone(), grant_amount);
    
    // Set user role (non-admin)
    state.user_roles.insert(new_user_id.clone(), false);

    // Create transaction record
    let transaction = Transaction {
        id: Uuid::new_v4().to_string(),
        from: Some(creator_id.clone()),
        to: Some(new_user_id.clone()),
        amount: grant_amount,
        transaction_type: TransactionType::InitialGrant,
        timestamp: Utc::now(),
        memo: Some("Initial user grant".to_string()),
    };
    state.transactions.push(transaction);

    let user = User {
        id: new_user_id,
        balance: grant_amount,
        created_at: Utc::now(),
        is_admin: false,
    };

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "User registered successfully with initial grant",
        user
    )))
}

pub async fn get_balance(
    path: web::Path<String>,
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let user_id = path.into_inner();
    let state = data.token_state.lock().unwrap();

    let balance = state.balances.get(&user_id).unwrap_or(&0);
    let is_admin = state.user_roles.get(&user_id).unwrap_or(&false);

    let user = User {
        id: user_id,
        balance: *balance,
        created_at: Utc::now(), // Note: In a real app, you'd store actual creation time
        is_admin: *is_admin,
    };

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "Balance retrieved successfully",
        user
    )))
}

pub async fn get_total_supply(data: web::Data<AppState>) -> Result<HttpResponse> {
    let state = data.token_state.lock().unwrap();
    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "Total supply retrieved successfully",
        state.info.total_supply
    )))
}

pub async fn transfer_tokens(
    req: web::Json<TransferRequest>,
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let mut state = data.token_state.lock().unwrap();

    // Validate transfer
    if req.from == req.to {
        return Ok(HttpResponse::BadRequest().json(ApiResponse::<()>::error(
            "Cannot transfer to yourself"
        )));
    }

    if req.amount == 0 {
        return Ok(HttpResponse::BadRequest().json(ApiResponse::<()>::error(
            "Transfer amount must be greater than 0"
        )));
    }

    // Check if sender has enough balance
    let sender_balance = state.balances.get(&req.from).unwrap_or(&0);

    if *sender_balance < req.amount {
        return Ok(HttpResponse::BadRequest().json(ApiResponse::<()>::error(
            "Not enough tokens!"
        )));
    }

    // Update balances
    let new_sender_balance = sender_balance - req.amount;
    state.balances.insert(req.from.clone(), new_sender_balance);

    let receiver_balance = state.balances.get(&req.to).unwrap_or(&0);
    let new_receiver_balance = receiver_balance + req.amount;
    state.balances.insert(req.to.clone(), new_receiver_balance);

    // Create transaction record
    let transaction = Transaction {
        id: Uuid::new_v4().to_string(),
        from: Some(req.from.clone()),
        to: Some(req.to.clone()),
        amount: req.amount,
        transaction_type: TransactionType::Transfer,
        timestamp: Utc::now(),
        memo: req.memo.clone(),
    };
    state.transactions.push(transaction);

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        &format!("Successfully transferred {} tokens to {}", req.amount, req.to),
        ()
    )))
}

pub async fn mint_tokens(
    req: web::Json<MintRequest>,
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let mut state = data.token_state.lock().unwrap();

    // Check if caller is the creator
    if req.caller_id != state.info.creator_id {
        return Ok(HttpResponse::Forbidden().json(ApiResponse::<()>::error(
            "Only the creator can mint tokens"
        )));
    }

    if req.amount == 0 {
        return Ok(HttpResponse::BadRequest().json(ApiResponse::<()>::error(
            "Mint amount must be greater than 0"
        )));
    }

    // Update total supply
    state.info.total_supply += req.amount;

    // Update recipient balance
    let current_balance = state.balances.get(&req.to).unwrap_or(&0);
    let new_balance = current_balance + req.amount;
    state.balances.insert(req.to.clone(), new_balance);

    // Create transaction record
    let transaction = Transaction {
        id: Uuid::new_v4().to_string(),
        from: None,
        to: Some(req.to.clone()),
        amount: req.amount,
        transaction_type: TransactionType::Mint,
        timestamp: Utc::now(),
        memo: req.reason.clone(),
    };
    state.transactions.push(transaction);

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        &format!("Successfully minted {} tokens to {}", req.amount, req.to),
        ()
    )))
}

pub async fn burn_tokens(
    req: web::Json<BurnRequest>,
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let mut state = data.token_state.lock().unwrap();

    // Check if caller is the creator
    if req.caller_id != state.info.creator_id {
        return Ok(HttpResponse::Forbidden().json(ApiResponse::<()>::error(
            "Only the creator can burn tokens"
        )));
    }

    if req.amount == 0 {
        return Ok(HttpResponse::BadRequest().json(ApiResponse::<()>::error(
            "Burn amount must be greater than 0"
        )));
    }

    // Check if creator has enough balance to burn
    let creator_balance = *state.balances.get(&req.caller_id).unwrap_or(&0);
    if creator_balance < req.amount {
        return Ok(HttpResponse::BadRequest().json(ApiResponse::<()>::error(
            "Not enough tokens to burn"
        )));
    }

    // Update total supply and creator balance
    state.info.total_supply -= req.amount;
    let new_creator_balance = creator_balance - req.amount;
    state.balances.insert(req.caller_id.clone(), new_creator_balance);

    // Create transaction record
    let transaction = Transaction {
        id: Uuid::new_v4().to_string(),
        from: Some(req.caller_id.clone()),
        to: None,
        amount: req.amount,
        transaction_type: TransactionType::Burn,
        timestamp: Utc::now(),
        memo: req.reason.clone(),
    };
    state.transactions.push(transaction);

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        &format!("Successfully burned {} tokens", req.amount),
        ()
    )))
}

pub async fn get_all_users(data: web::Data<AppState>) -> Result<HttpResponse> {
    let state = data.token_state.lock().unwrap();

    let users: Vec<User> = state.balances
        .iter()
        .map(|(id, balance)| {
            let is_admin = state.user_roles.get(id).unwrap_or(&false);
            User {
                id: id.clone(),
                balance: *balance,
                created_at: Utc::now(), // Note: In a real app, you'd store actual creation time
                is_admin: *is_admin,
            }
        })
        .collect();

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "Users retrieved successfully",
        users
    )))
}

pub async fn search_users(
    req: web::Json<SearchRequest>,
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let state = data.token_state.lock().unwrap();
    let query = req.query.to_lowercase();
    let limit = req.limit.unwrap_or(50);

    let users: Vec<User> = state.balances
        .iter()
        .filter(|(id, _)| id.to_lowercase().contains(&query))
        .take(limit)
        .map(|(id, balance)| {
            let is_admin = state.user_roles.get(id).unwrap_or(&false);
            User {
                id: id.clone(),
                balance: *balance,
                created_at: Utc::now(),
                is_admin: *is_admin,
            }
        })
        .collect();

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "Users search completed",
        users
    )))
}

pub async fn get_transaction_history(
    user_id: Option<web::Path<String>>,
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let state = data.token_state.lock().unwrap();
    
    let transactions = if let Some(user_id) = user_id {
        // Filter transactions for specific user
        let user_id = user_id.into_inner();
        state.transactions
            .iter()
            .filter(|tx| {
                tx.from.as_ref().map_or(false, |f| f == &user_id) ||
                tx.to.as_ref().map_or(false, |t| t == &user_id)
            })
            .cloned()
            .collect::<Vec<_>>()
    } else {
        // Return all transactions
        state.transactions.clone()
    };

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "Transaction history retrieved successfully",
        transactions
    )))
}

pub async fn get_user_stats(data: web::Data<AppState>) -> Result<HttpResponse> {
    let state = data.token_state.lock().unwrap();
    
    let stats = UserStats {
        total_users: state.balances.len(),
        total_transactions: state.transactions.len(),
        active_users: state.balances.iter().filter(|(_, &balance)| balance > 0).count(),
    };

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "User statistics retrieved successfully",
        stats
    )))
}

pub async fn get_user_by_id(
    path: web::Path<String>,
    data: web::Data<AppState>,
) -> Result<HttpResponse> {
    let user_id = path.into_inner();
    let state = data.token_state.lock().unwrap();

    let balance = state.balances.get(&user_id);
    if balance.is_none() {
        return Ok(HttpResponse::NotFound().json(ApiResponse::<()>::error(
            "User not found"
        )));
    }

    let is_admin = state.user_roles.get(&user_id).unwrap_or(&false);
    let user = User {
        id: user_id,
        balance: *balance.unwrap(),
        created_at: Utc::now(),
        is_admin: *is_admin,
    };

    Ok(HttpResponse::Ok().json(ApiResponse::success(
        "User retrieved successfully",
        user
    )))
}
