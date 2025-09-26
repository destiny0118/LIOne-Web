<template>
    <div class="login-page">
        <!-- 背景动态几何 -->
        <div class="geo-circle circle1"></div>
        <div class="geo-circle circle2"></div>
        <div class="geo-circle circle3"></div>
        <div class="geo-circle circle4"></div>
        <div class="geo-circle circle5"></div>

        <!-- 登录卡片 -->
        <div class="login-card">
            <!-- 标题 -->
            <div class="title-container">
                <h2 class="title typing-title">
                    <span v-for="(char, index) in displayedChars" :key="index" :class="{
                        fadeOut: fadingIndices.includes(index),
                        floatOut: floatingIndices.includes(index),
                        highlight: floatingIndices.includes(index)
                    }">
                        {{ char }}
                    </span>
                </h2>
            </div>

            <!-- 登录表单 -->
            <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form" label-position="left">
                <el-form-item prop="username">
                    <el-input v-model="loginForm.username" placeholder="请输入用户名" prefix-icon="el-icon-user" />
                </el-form-item>

                <el-form-item prop="password">
                    <el-input v-model="loginForm.password" :type="passwordType" placeholder="请输入密码"
                        prefix-icon="el-icon-lock" @keyup.enter.native="handleLogin" />
                    <span class="show-pwd" @click="showPwd">
                        <svg-icon :icon-class="passwordType === 'password' ? 'eye' : 'eye-open'" />
                    </span>
                </el-form-item>

                <el-button :loading="loading" type="primary" class="login-btn" @click.native.prevent="handleLogin">
                    登录
                </el-button>
            </el-form>

            <div class="tips">
                <span>用户名: admin</span>
                <span>密码: any</span>
            </div>
        </div>
    </div>
</template>

<script>
import { validUsername } from '@/utils/validate'

export default {
    name: 'Login',
    data() {
        return {
            loginForm: { username: '', password: '' },
            loginRules: {
                username: [
                    {
                        required: true,
                        trigger: 'blur',
                        validator: (r, v, c) => { validUsername(v) ? c() : c(new Error('请输入正确用户名')) }
                    }
                ],
                password: [
                    {
                        required: true,
                        trigger: 'blur',
                        validator: (r, v, c) => { v.length >= 6 ? c() : c(new Error('密码不能少于6位')) }
                    }
                ]
            },
            loading: false,
            passwordType: 'password',
            redirect: undefined,

            // 标题动画
            titles: ['Leuven Instruments', 'LIOne', 'LOne'],
            currentTitleIndex: 0,
            displayedChars: [],
            fadingIndices: [],
            floatingIndices: [],
            typeTimer: null
        }
    },
    mounted() {
        this.startTyping()
    },
    beforeDestroy() {
        clearTimeout(this.typeTimer)
    },
    methods: {
        // 智能提取首字母 + One
        extractInitialOne(str) {
            const words = str.split(' ').filter(w => w)
            const initials = words.map(w => w[0]).join('')
            return initials + 'One'
        },

        // startTyping() {
        //   const nextIndex = (this.currentTitleIndex + 1) % this.titles.length
        //   const current = this.titles[this.currentTitleIndex]
        //   let next = this.titles[nextIndex]

        //   // 如果是 Leuven Instruments -> LIOne，智能首字母提取
        //   if (current === 'Leuven Instruments' && next === 'LIOne') {
        //     next = this.extractInitialOne(current)
        //   }

        //   // 特殊动画 LIOne -> LOne
        //   if (current === 'LIOne' && next === 'LOne') {
        //     this.displayedChars = current.split('')
        //     this.fadingIndices = []
        //     this.floatingIndices = [1] // I 和 O 漂浮
        //     this.typeTimer = setTimeout(() => {
        //       this.displayedChars = next.split('')
        //       this.fadingIndices = []
        //       this.floatingIndices = []
        //       this.currentTitleIndex = nextIndex
        //       this.typeTimer = setTimeout(this.startTyping, 1500)
        //     }, 800) // 漂浮 + 缩小淡出时间
        //   } else {
        //     // 普通打字机
        //     this.displayedChars = []
        //     let i = 0
        //     const chars = next.split('').map(c => (c === ' ' ? '\u00A0' : c))
        //     const typeChar = () => {
        //       if (i < chars.length) {
        //         this.displayedChars.push(chars[i])
        //         i++
        //         this.typeTimer = setTimeout(typeChar, 100)
        //       } else {
        //         this.currentTitleIndex = nextIndex
        //         this.typeTimer = setTimeout(this.startTyping, 1500)
        //       }
        //     }
        //     typeChar()
        //   }
        // },

        startTyping() {
            const nextIndex = (this.currentTitleIndex + 1) % this.titles.length
            const current = this.titles[this.currentTitleIndex]
            let next = this.titles[nextIndex]

            // // 如果是 Leuven Instruments -> LIOne，提取首字母动画
            // if (current === 'Leuven Instruments' && next === 'LIOne') {
            //   this.displayedChars = current.split('')
            //   this.fadingIndices = []
            //   this.floatingIndices = []

            //   // 先让除了 L/I 之外的字母淡出
            //   this.fadingIndices = this.displayedChars.map((c, i) =>
            //     (c.toUpperCase() !== 'L' && c.toUpperCase() !== 'I') ? i : -1
            //   ).filter(i => i !== -1)

            //   this.typeTimer = setTimeout(() => {
            //     // 替换成 LIOne
            //     this.displayedChars = this.extractInitialOne(current).split('')
            //     this.fadingIndices = []
            //     this.floatingIndices = []
            //     this.currentTitleIndex = nextIndex
            //     this.typeTimer = setTimeout(this.startTyping, 1500)
            //   }, 1000) // 淡出过渡时间
            // }

            if (current === 'Leuven Instruments' && next === 'LIOne') {
                this.displayedChars = current.split('')
                this.fadingIndices = []
                this.floatingIndices = []

                // 让非 L/I 的字母淡出
                this.fadingIndices = this.displayedChars.map((c, i) =>
                    (c.toUpperCase() !== 'L' && c.toUpperCase() !== 'I') ? i : -1
                ).filter(i => i !== -1)

                // 给 L/I 添加高亮过渡
                this.floatingIndices = this.displayedChars.map((c, i) =>
                    (c.toUpperCase() === 'L' || c.toUpperCase() === 'I') ? i : -1
                ).filter(i => i !== -1)

                // 过渡后拼接 One
                this.typeTimer = setTimeout(() => {
                    this.displayedChars = ['L', 'I']
                    let i = 0
                    const chars = 'One'.split('')
                    const typeChar = () => {
                        if (i < chars.length) {
                            this.displayedChars.push(chars[i])
                            i++
                            this.typeTimer = setTimeout(typeChar, 120)
                        } else {
                            this.currentTitleIndex = nextIndex
                            this.fadingIndices = []
                            this.floatingIndices = []
                            this.typeTimer = setTimeout(this.startTyping, 1500)
                        }
                    }
                    typeChar()
                }, 1000) // 等待淡出 + 高亮动画完成
            }


            // 特殊动画 LIOne -> LOne
            else if (current === 'LIOne' && next === 'LOne') {
                this.displayedChars = current.split('')
                this.fadingIndices = []
                this.floatingIndices = [1] // I 字母漂浮
                this.typeTimer = setTimeout(() => {
                    this.displayedChars = next.split('')
                    this.fadingIndices = []
                    this.floatingIndices = []
                    this.currentTitleIndex = nextIndex
                    this.typeTimer = setTimeout(this.startTyping, 1500)
                }, 800)
            }

            // 普通打字机
            else {
                this.displayedChars = []
                let i = 0
                const chars = next.split('').map(c => (c === ' ' ? '\u00A0' : c))
                const typeChar = () => {
                    if (i < chars.length) {
                        this.displayedChars.push(chars[i])
                        i++
                        this.typeTimer = setTimeout(typeChar, 100)
                    } else {
                        this.currentTitleIndex = nextIndex
                        this.typeTimer = setTimeout(this.startTyping, 1500)
                    }
                }
                typeChar()
            }
        },



        showPwd() { this.passwordType = this.passwordType === 'password' ? '' : 'password' },

        handleLogin() {
            this.$refs.loginForm.validate(valid => {
                if (valid) {
                    this.loading = true
                    this.$store.dispatch('user/login', this.loginForm).then(() => {
                        this.$router.push({ path: this.redirect || '/' })
                        this.loading = false
                    }).catch(() => { this.loading = false })
                }
            })
        }
    }
}
</script>

<style lang="scss" scoped>
/* 页面背景 */
.login-page {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    background: linear-gradient(135deg, #2e4fa3, #5b4bb7, #704fd1);
    overflow: hidden;

    .geo-circle {
        position: absolute;
        border-radius: 50%;
        background: rgba(200, 220, 255, 0.02);
        animation: float 20s infinite alternate ease-in-out;
    }

    .circle1 {
        width: 250px;
        height: 250px;
        top: 5%;
        left: 10%;
    }

    .circle2 {
        width: 300px;
        height: 300px;
        bottom: 5%;
        right: 5%;
    }

    .circle3 {
        width: 180px;
        height: 180px;
        top: 50%;
        right: 50%;
    }

    .circle4 {
        width: 120px;
        height: 120px;
        top: 30%;
        left: 60%;
        background: rgba(255, 255, 255, 0.015);
    }

    .circle5 {
        width: 150px;
        height: 150px;
        bottom: 20%;
        left: 30%;
        background: rgba(255, 255, 255, 0.018);
    }

    @keyframes float {
        0% {
            transform: translateY(0) rotate(0deg);
        }

        50% {
            transform: translateY(-20px) rotate(20deg);
        }

        100% {
            transform: translateY(0) rotate(0deg);
        }
    }

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        background-image: radial-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px);
        background-size: 50px 50px;
        pointer-events: none;
    }
}

/* 登录卡片 */
.login-card {
    width: 400px;
    padding: 40px 30px;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(12px);
    border-radius: 12px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    text-align: center;
    position: relative;
    z-index: 1;
}

/* 标题 */
.title-container {
    margin-bottom: 30px;
}

.typing-title {
    font-size: 26px;
    font-weight: bold;
    color: #fff;
    min-height: 36px;
    white-space: nowrap;
    overflow: hidden;
}

.typing-title span {
    display: inline-block;
    margin: 0;
    padding: 0;
    letter-spacing: 0;
    transition: all 0.8s ease;
}

.typing-title span.highlight {
    color: #ffeb3b;
    text-shadow: 0 0 8px #fff, 0 0 12px #ffd700;
    transform: scale(1.3);
    transition: all 0.6s ease;
}


.typing-title span.fadeOut {
    opacity: 0;
    transform: scale(0);
}

.typing-title span.floatOut {
    animation: floatFade 0.8s forwards;
}

@keyframes floatFade {
    0% {
        opacity: 1;
        transform: translateY(0) rotate(0deg) scale(1);
    }

    50% {
        opacity: 0.5;
        transform: translateY(-20px) rotate(90deg) scale(0.5);
    }

    100% {
        opacity: 0;
        transform: translateY(-40px) rotate(180deg) scale(0);
    }
}

/* 输入框 */
.el-input {
    width: 100%;
}

.el-input input {
    color: #fff;
}

.el-input::placeholder {
    color: rgba(255, 255, 255, 0.7);
}

.el-form-item {
    margin-bottom: 20px;
    position: relative;
}

.show-pwd {
    position: absolute;
    right: 10px;
    top: 8px;
    font-size: 16px;
    cursor: pointer;
    color: #fff;
}

/* 登录按钮 */
.login-btn {
    width: 100%;
    height: 42px;
    border-radius: 8px;
    font-size: 16px;
    margin-top: 10px;
    background: #4da6ff;
    border: none;
    color: #fff;
}

/* 提示信息 */
.tips {
    margin-top: 20px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.8);
    display: flex;
    justify-content: space-between;
}
</style>
