<template>
  <div class="login-page">
    <div class="login-card">
      <!-- 标题 -->
      <div class="title-container">
        <h2 class="title typing-title" :style="{ minWidth: maxTitleLength + 'ch' }">
          {{ currentTitle }}
        </h2>
      </div>

      <!-- 登录表单 -->
      <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form" label-position="left">
        <!-- 用户名 -->
        <el-form-item prop="username">
          <el-input v-model="loginForm.username" placeholder="请输入用户名" prefix-icon="el-icon-user" />
        </el-form-item>

        <!-- 密码 -->
        <el-form-item prop="password">
          <el-input v-model="loginForm.password" :type="passwordType" placeholder="请输入密码" prefix-icon="el-icon-lock"
            @keyup.enter.native="handleLogin" />
          <span class="show-pwd" @click="showPwd">
            <svg-icon :icon-class="passwordType === 'password' ? 'eye' : 'eye-open'" />
          </span>
        </el-form-item>

        <!-- 登录按钮 -->
        <el-button :loading="loading" type="primary" class="login-btn" @click.native.prevent="handleLogin">
          登录
        </el-button>
      </el-form>

      <!-- 小提示 -->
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
    const validateUsername = (rule, value, callback) => {
      if (!validUsername(value)) {
        callback(new Error('请输入正确的用户名'))
      } else {
        callback()
      }
    }
    const validatePassword = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error('密码不能少于6位'))
      } else {
        callback()
      }
    }
    return {
      loginForm: {
        username: '',
        password: ''
      },
      loginRules: {
        username: [{ required: true, trigger: 'blur', validator: validateUsername }],
        password: [{ required: true, trigger: 'blur', validator: validatePassword }]
      },
      loading: false,
      passwordType: 'password',
      redirect: undefined,

      // 标题轮播数据
      titles: ['Leuven Instruments', 'LIOne', 'LOne'],
      currentTitleIndex: 0,
      currentTitle: '',
      maxTitleLength: 0
    }
  },
  mounted() {
    this.maxTitleLength = Math.max(...this.titles.map(t => t.length))
    this.startTyping()
  },
  beforeDestroy() {
    clearTimeout(this.typeTimer)
  },
  methods: {
    startTyping() {
      let title = this.titles[this.currentTitleIndex]
      let i = 0
      this.currentTitle = ''
      const type = () => {
        if (i < title.length) {
          this.currentTitle += title[i]
          i++
          this.typeTimer = setTimeout(type, 100)
        } else {
          this.typeTimer = setTimeout(() => {
            this.currentTitleIndex = (this.currentTitleIndex + 1) % this.titles.length
            this.startTyping()
          }, 1500)
        }
      }
      type()
    },
    showPwd() {
      this.passwordType = this.passwordType === 'password' ? '' : 'password'
    },
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          this.$store.dispatch('user/login', this.loginForm).then(() => {
            this.$router.push({ path: this.redirect || '/' })
            this.loading = false
          }).catch(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
/* 页面整体背景 */
.login-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1f2a40, #3b4b6b);
}

/* 卡片 */
.login-card {
  width: 400px;
  padding: 40px 30px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  text-align: center;
}

/* 标题 */
.title {
  font-size: 26px;
  font-weight: bold;
  color: #333;
  margin-bottom: 30px;
  min-height: 36px;
  /* 保持高度 */
  white-space: nowrap;
  overflow: hidden;
}

.typing-title::after {
  content: '|';
  animation: blink 1s infinite;
  margin-left: 2px;
}

@keyframes blink {

  0%,
  50% {
    opacity: 1;
  }

  51%,
  100% {
    opacity: 0;
  }
}

/* 输入框 */
.el-input {
  width: 100%;
}

.el-form-item {
  margin-bottom: 20px;
  position: relative;
}

/* 密码显示按钮 */
.show-pwd {
  position: absolute;
  right: 10px;
  top: 8px;
  font-size: 16px;
  cursor: pointer;
  color: #999;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 40px;
  border-radius: 8px;
  font-size: 16px;
  margin-top: 10px;
}

/* 提示信息 */
.tips {
  margin-top: 20px;
  font-size: 12px;
  color: #888;
  display: flex;
  justify-content: space-between;
}

/*渐变 + 光晕效果（科技感）*/
// .login-page {
//   height: 100vh;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   background: radial-gradient(circle at 20% 30%, rgba(0, 150, 255, 0.2), transparent 60%),
//     radial-gradient(circle at 80% 70%, rgba(150, 0, 255, 0.2), transparent 60%),
//     linear-gradient(135deg, #1f2a40, #3b4b6b);
// }


/*
抽象几何背景（现代 UI 风格）
使用 CSS 绘制斜线/波浪/多边形
半透明叠加，层次感强
*/
// .login-page {
//   height: 100vh;
//   background: linear-gradient(135deg, #667eea, #764ba2);
//   position: relative;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// }

// .login-page::before {
//   content: '';
//   position: absolute;
//   top: -100px;
//   left: -100px;
//   width: 400px;
//   height: 400px;
//   background: rgba(255, 255, 255, 0.05);
//   transform: rotate(45deg);
//   border-radius: 20px;
// }

// .login-page::after {
//   content: '';
//   position: absolute;
//   bottom: -120px;
//   right: -80px;
//   width: 500px;
//   height: 500px;
//   background: rgba(0, 0, 0, 0.1);
//   border-radius: 50%;
// }

/* 3
插画/背景图（商业化产品常见）

用一张 SVG/PNG 插画（例如科技感的曲线网格）

背景设置半透明遮罩，保证表单清晰

*/

// .login-page {
//   height: 100vh;
//   background: url('/assets/bg-pattern.svg') no-repeat center center;
//   background-size: cover;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   position: relative;
// }

// .login-page::after {
//   content: '';
//   position: absolute;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.4);
//   /* 半透明遮罩，避免文字看不清 */
// }

// .login-card {
//   position: relative;
//   z-index: 1;
//   /* 确保在遮罩之上 */
// }

.login-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  background: linear-gradient(135deg, #3b5ca5, #6c4bbd);
  /* 亮一些的蓝紫渐变 */
}

.login-page::before {
  content: '';
  position: absolute;
  top: -80px;
  left: -60px;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.08);
  /* 亮色几何 */
  transform: rotate(45deg);
  border-radius: 20px;
}

.login-page::after {
  content: '';
  position: absolute;
  bottom: -100px;
  right: -80px;
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.06);
  /* 柔和圆形 */
  border-radius: 50%;
}


.login-card {
  width: 400px;
  padding: 40px 30px;
  background: rgba(255, 255, 255, 0.15);
  /* 更亮、更透明 */
  backdrop-filter: blur(10px);
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  text-align: center;
  position: relative;
  z-index: 1;
}


.typing-title {
  color: #fff;
  /* 标题白色 */
}

.el-input input {
  color: #fff;
  /* 输入文字 */
}

.el-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
  /* placeholder 半透明白 */
}


.geo-circle {
  position: absolute;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  top: 20%;
  left: 60%;
  animation: float 12s infinite alternate ease-in-out;
}
</style>
