const ApiClient = {
    KEYS: {
        TOKEN: 'sololedger_token',
        TXS: 'sololedger_txs'
    },

    async delay(ms = 150) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    safeParse(key, fallback) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : fallback;
        } catch (err) {
            return fallback;
        }
    },

    safeWrite(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    async login(email, password) {
        await this.delay(300);
        if (email.trim() === 'admin@sololedger.nl' && password === 'wachtwoord2026') {
            return { token: 'sololedger_secure_token' };
        }
        throw new Error('E-mailadres of wachtwoord is onjuist.');
    },

    async getTransactions() {
        await this.delay(100);
        let txs = this.safeParse(this.KEYS.TXS, null);
        if (!txs) {
            txs = [
                { id: 1, type: 'inkomst', date: '2026-07-30', desc: 'Factuur #2026-001 - TechCorp', amount: 1450.00 },
                { id: 2, type: 'uitgave', date: '2026-07-28', desc: 'NS Treinabonnement zakelijk', amount: 185.00 },
                { id: 3, type: 'inkomst', date: '2026-07-20', desc: 'Factuur #2026-002 - Studio Flex', amount: 850.00 }
            ];
            this.safeWrite(this.KEYS.TXS, txs);
        }
        return txs;
    },

    async getDashboardStats() {
        const txs = await this.getTransactions();
        let income = 0;
        
        txs.forEach(t => {
            if (t.type === 'inkomst') income += parseFloat(t.amount) || 0;
        });

        // 35% reservering voor btw + inkomstenbelasting in de live buffer
        const taxBuffer = income * 0.35;

        return {
            income: income.toFixed(2).replace('.', ','),
            taxBuffer: taxBuffer.toFixed(2).replace('.', ','),
            openAmount: '1.250,00'
        };
    }
};

window.ApiClient = ApiClient;