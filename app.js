const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            currentTime: '00:00:00',
            isCountdown: false,
            countdownMinutes: 60,
            countdownSeconds: 0,
            countdownRunning: false,
            countdownTotal: 0,
            showZhuyin: false,
            isDarkMode: false,
            formData: {
                examTime: 60,
                subject: '',
                teacher: ''
            }
        };
    },
    computed: {
        countdownDisplay() {
            const minutes = Math.floor(this.countdownSeconds / 60);
            const seconds = this.countdownSeconds % 60;
            return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        },
        showInfo() {
            const subject = String(this.formData.subject || '').trim();
            const teacher = String(this.formData.teacher || '').trim();
            return subject.length > 0 || teacher.length > 0;
        }
    },
    methods: {
        updateTime() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            this.currentTime = `${hours}:${minutes}:${seconds}`;
        },
        toggleTimeMode() {
            this.isCountdown = !this.isCountdown;
            if (this.isCountdown && this.countdownSeconds === 0) {
                this.countdownSeconds = this.countdownMinutes * 60;
            }
        },
        toggleZhuyin() {
            this.showZhuyin = !this.showZhuyin;
        },
        toggleDarkMode() {
            this.isDarkMode = !this.isDarkMode;
            if (this.isDarkMode) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        },
        startCountdown() {
            if (!this.countdownRunning && this.countdownSeconds > 0) {
                this.countdownRunning = true;
                this.countdownInterval = setInterval(() => {
                    if (this.countdownSeconds > 0) {
                        this.countdownSeconds--;
                    } else {
                        this.pauseCountdown();
                        this.notifyCountdownEnd();
                    }
                }, 1000);
            }
        },
        pauseCountdown() {
            this.countdownRunning = false;
            if (this.countdownInterval) {
                clearInterval(this.countdownInterval);
            }
        },
        resetCountdown() {
            this.pauseCountdown();
            this.countdownSeconds = this.countdownMinutes * 60;
        },
        updateCountdownMinutes() {
            this.countdownMinutes = parseInt(this.formData.examTime) || 0;
            if (!this.countdownRunning) {
                this.countdownSeconds = this.countdownMinutes * 60;
            }
        },
        notifyCountdownEnd() {
            alert('倒數計時已結束！');
        },
        // 簡單的注音轉換函數
        addZhuyin(text) {
            if (!text || !this.showZhuyin) {
                return text;
            }
            
            // 基本的注音對應表（簡化版本，只包含常用字）
            const zhuyinMap = {
                '科': '科ㄎㄜ',
                '目': '目ㄇㄨˋ',
                '監': '監ㄐㄧㄢ',
                '考': '考ㄎㄠˇ',
                '老': '老ㄌㄠˇ',
                '師': '師ㄕ',
                '時': '時ㄕˊ',
                '間': '間ㄐㄧㄢ',
                '分': '分ㄈㄣ',
                '鐘': '鐘ㄓㄨㄥ'
            };
            
            let result = text;
            for (const char in zhuyinMap) {
                const regex = new RegExp(char, 'g');
                result = result.replace(regex, `<ruby>${char}<rt>${zhuyinMap[char].substring(1)}</rt></ruby>`);
            }
            return result;
        },
        getDisplayText(text) {
            if (!text || text.trim() === '') return '(未輸入)';
            if (!this.showZhuyin) {
                return text;
            }
            return this.addZhuyin(text);
        }
    },
    watch: {
        isDarkMode(newVal) {
            if (newVal) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        },
        formData: {
            handler(newVal) {
                // 觀察 formData 的變化，觸發響應式更新
                this.$forceUpdate();
            },
            deep: true
        }
    },
    mounted() {
        // Update time every second
        this.updateTime();
        setInterval(() => {
            if (!this.isCountdown) {
                this.updateTime();
            }
        }, 1000);

        // Set initial countdown time
        this.countdownSeconds = this.countdownMinutes * 60;
    },
    beforeUnmount() {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
    }
});

app.mount('#app');
