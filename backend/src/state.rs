use std::collections::HashMap;
use std::sync::Mutex;
use crate::models::{TokenInfo, TokenState, User, Transaction, TransactionType};
use chrono::Utc;
use uuid::Uuid;

pub struct AppState {
    pub token_state: Mutex<TokenState>,
}

impl AppState {
    pub fn new() -> Self {
        let creator_id = "admin".to_string();
        let initial_supply = 1_000_000u64;

        let token_info = TokenInfo {
            name: "🌟 Star Token".to_string(),
            symbol: "⭐".to_string(),
            total_supply: initial_supply,
            creator_id: creator_id.clone(),
            decimals: 18,
            description: "Magical Star-Powered Tokens ✨".to_string(),
        };

        let mut balances = HashMap::new();
        let mut user_roles = HashMap::new();
        let mut transactions = Vec::new();

        // Set admin balance and role
        balances.insert(creator_id.clone(), initial_supply);
        user_roles.insert(creator_id.clone(), true);

        // Create initial transaction record
        let initial_transaction = Transaction {
            id: Uuid::new_v4().to_string(),
            from: None,
            to: Some(creator_id.clone()),
            amount: initial_supply,
            transaction_type: TransactionType::Mint,
            timestamp: Utc::now(),
            memo: Some("Initial token creation".to_string()),
        };
        transactions.push(initial_transaction);

        let token_state = TokenState {
            info: token_info,
            balances,
            transactions,
            user_roles,
        };

        Self {
            token_state: Mutex::new(token_state),
        }
    }

    pub fn add_transaction(&self, transaction: Transaction) {
        if let Ok(mut state) = self.token_state.lock() {
            state.transactions.push(transaction);
        }
    }

    pub fn get_user_role(&self, user_id: &str) -> bool {
        if let Ok(state) = self.token_state.lock() {
            *state.user_roles.get(user_id).unwrap_or(&false)
        } else {
            false
        }
    }
}
