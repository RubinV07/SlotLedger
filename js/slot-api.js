const SlotApi = {
    KEYS: {
        TOKEN: 'slotledger_token',
        ACCOUNT: 'slotledger_account',
        APPTS: 'slotledger_appointments'
    },

    async getAccount() {
        let account = JSON.parse(localStorage.getItem(this.KEYS.ACCOUNT));
        if (!account) {
            account = {
                name: "Kapsalon De Vries",
                email: "info@kapsalondevries.nl",
                plan: "Pro",
                features: {
                    smsReminders: true,
                    onlinePayments: true,
                    customBranding: true
                }
            };
            localStorage.setItem(this.KEYS.ACCOUNT, JSON.stringify(account));
        }
        return account;
    },

    async updateAccountPlan(newPlan) {
        let account = await this.getAccount();
        account.plan = newPlan;
        account.features.smsReminders = (newPlan === 'Pro');
        localStorage.setItem(this.KEYS.ACCOUNT, JSON.stringify(account));
        return account;
    },

    async checkAuth() {
        if (!localStorage.getItem(this.KEYS.TOKEN)) {
            localStorage.setItem(this.KEYS.TOKEN, 'active_session_token');
        }
    },

    async getAppointments() {
        await this.checkAuth();
        let appts = JSON.parse(localStorage.getItem(this.KEYS.APPTS));
        if (!appts) {
            appts = [
                { id: 1, clientName: 'Sophie de Jong', service: 'Knippen en Fohnen', date: '2026-08-02', time: '09:00', phone: '+31 6 12345678', status: 'Bevestigd' },
                { id: 2, clientName: 'Marc Vervaet', service: 'Baard Trimmen', date: '2026-08-02', time: '10:30', phone: '+32 471 234567', status: 'Bevestigd' }
            ];
            localStorage.setItem(this.KEYS.APPTS, JSON.stringify(appts));
        }
        return appts;
    },

    async addAppointment(data) {
        let appts = await this.getAppointments();
        const newAppt = {
            id: Date.now(),
            clientName: data.clientName,
            service: data.service,
            date: data.date,
            time: data.time,
            phone: data.phone || '',
            status: 'Bevestigd'
        };
        appts.unshift(newAppt);
        localStorage.setItem(this.KEYS.APPTS, JSON.stringify(appts));
        
        // Trigger een storage event zodat openstaande tabbladen direct verversen
        window.dispatchEvent(new Event('storage'));
        return true;
    },

    async cancelAppointment(id) {
        let appts = await this.getAppointments();
        appts = appts.filter(a => a.id !== id);
        localStorage.setItem(this.KEYS.APPTS, JSON.stringify(appts));
        
        window.dispatchEvent(new Event('storage'));
        return true;
    }
};

window.SlotApi = SlotApi;