<template>
  <el-container style="height: 100vh; padding: 20px">
    <el-header style="font-size: 20px; font-weight: bold">
      软件需求管理平台
    </el-header>

    <el-main>
      <!-- 上：配置区 -->
      <!-- 远程电脑 配置 -->
      <el-card shadow="hover" class="mb-3">
        <div slot="header">远程测试配置</div>
        <el-form :model="config" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="5">
              <el-form-item label="IP地址">
                <el-select v-model="config.ip" placeholder="输入或选择IP地址" filterable allow-create default-first-option
                  @change="onIPChange">
                  <el-option v-for="j in IPConfigList" :key="j.ip" :label="j.ip" :value="j.ip" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="用户名">
                <el-input v-model="config.username"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="密码">
                <el-input v-model="config.password" show-password></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="2" class="flex-center">
              <el-button type="primary" @click="saveIPConfig">保存配置</el-button>
            </el-col>
          </el-row>
        </el-form>
      </el-card>

      <!-- 软件需求配置 -->
      <el-card shadow="hover" class="mb-3">
        <div slot="header" class="card-header">
          <i class="el-icon-s-operation" style="margin-right:8px;color:#409EFF;"></i>
          <span class="header-title">软件需求配置</span>
        </div>
        <!-- <div slot="header">软件需求配置</div> -->
        <el-form :model="Requirement" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="5">
              <el-form-item label="机台编号">
                <el-input v-model="Requirement.machineID" placeholder="请输入机台编号"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="LEES编号">
                <el-input v-model="Requirement.leesCode" placeholder="请输入LEES编号"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="需求名称">
                <el-input v-model="Requirement.title" placeholder="请输入需求名称"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="重要程度">
                <el-input v-model="Requirement.priority" placeholder="请选择优先级"></el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="20">
            <el-col :span="5">
              <el-form-item label="开发">
                <el-input v-model="Requirement.developerName" placeholder="开发人员姓名"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="测试">
                <el-input v-model="Requirement.testerName" placeholder="测试人员姓名"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="上机测试">
                <el-input v-model="Requirement.uaTesterName" placeholder="上机测试人员"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="现场验证">
                <el-input v-model="Requirement.onsiteTesterName" placeholder="现场验证人员"></el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="20" class="action-row">
            <el-col :span="5">
              <el-form-item label="仓库">
                <el-select v-model="Requirement.gitRepo" placeholder="选择仓库" filterable allow-create default-first-option
                  @change="onRepoChange">
                  <el-option v-for="r in repoList" :key="r.id" :label="r.name" :value="r.id" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="分支">
                <el-select v-model="Requirement.gitBranch" placeholder="选择分支">
                  <el-option v-for="b in branchList" :key="b" :label="b" :value="b" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3" class="flex-end">
              <el-button type="primary" @click="saveRequirement">保存配置</el-button>
              <!-- <el-button type="success" @click="testConnection">测试连接</el-button> -->
            </el-col>
          </el-row>
        </el-form>
      </el-card>



      <!-- 中：构建控制区 -->
      <el-card shadow="hover" class="mb-3">
        <div slot="header">
          构建控制
          <el-tag :type="buildStatusTag" style="margin-left: 10px">{{
            buildStatusText
          }}</el-tag>
        </div>

        <div style="margin-bottom: 15px">
          <el-button type="success" @click="triggerBuild">触发构建</el-button>
          <el-button @click="getBuildStatus">刷新状态</el-button>
          <el-button type="info" @click="showLog = true">查看日志</el-button>
        </div>
      </el-card>

      <!-- 下：构建阶段 -->
      <el-card shadow="hover">
        <div slot="header">构建进度</div>
        <el-steps :active="activeStep" finish-status="success" align-center>
          <el-step title="开发"></el-step>
          <el-step title="部署"></el-step>
          <el-step title="测试"></el-step>
          <el-step title="上机"></el-step>
        </el-steps>
      </el-card>
    </el-main>

    <!-- 日志弹窗 -->
    <el-dialog title="构建日志" :visible.sync="showLog" width="60%">
      <pre style="
          background: #f5f5f5;
          padding: 10px;
          max-height: 400px;
          overflow: auto;
        ">
        {{ buildLog }}
      </pre>
    </el-dialog>
  </el-container>
</template>

<script>
import { queryIPConfig, addOrUpdate, requirementAddOrUpdate, buildProject } from '@/api/Jenkins'

export default {
  data() {
    return {
      config: {
        ip: '',
        username: '',
        password: '',
        gitlabUrl: '',
        repo: '',
        branch: ''
      },
      Requirement: {
        machineID: '',
        leesCode: '',
        title: '',
        priority: '',
        gitRepo: '',
        gitBranch: '',
        developerName: '',
        testerName: '',
        uaTesterName: '',
        onsiteTesterName: '',
        creatorID: 1,
        creatorName: 'yyg'
      },
      IPConfigList: [],
      repoList: [
        { id: 1, name: 'project-A' },
        { id: 2, name: 'project-B' }
      ],
      branchList: ['master', 'dev', 'feature-x'],
      activeStep: 0,
      buildStatus: 'idle', // idle, running, success, failed
      buildLog: '暂无日志',
      showLog: false
    }
  },
  created() {
    this.getIPConfig()
  },
  computed: {
    buildStatusText() {
      switch (this.buildStatus) {
        case 'running': return '构建中'
        case 'success': return '成功'
        case 'failed': return '失败'
        default: return '空闲'
      }
    },
    buildStatusTag() {
      switch (this.buildStatus) {
        case 'running': return 'warning'
        case 'success': return 'success'
        case 'failed': return 'danger'
        default: return 'info'
      }
    }
  },
  methods: {
    // IP地址配置
    onIPChange(val) {
      const selected = this.IPConfigList.find(j => j.ip === val);
      if (selected) {
        this.config.ip = selected.ip;
        this.config.username = selected.username;
        this.config.password = selected.password;
      } else {
        // 如果是手动输入的新地址，就清空用户名和密码
        this.config.username = "";
        this.config.password = "";
      }
    },
    //查询数据库IP配置
    getIPConfig() {
      queryIPConfig().then(res => {
        console.log("queryIPConfig:", res)
        this.IPConfigList = res
        console.log("this.IPConfigList:", this.IPConfigList[0].ip)
      }).catch(err => {
        this.$message.error('获取数据失败: ' + err.message)
      })
    },
    //保存配置
    saveIPConfig() {
      let IPConfig = { 'ip': this.config.ip, 'username': this.config.username, 'password': this.config.password }
      console.log('saveIPConfig ip:', IPConfig)
      addOrUpdate(IPConfig).then(res => {
        this.$message.success('保存成功')
      }).catch(err => {
        this.$message.error('保存失败: ' + err.message)
      })
      this.$message.success('配置已保存')
    },
    //保存软件需求配置
    saveRequirement() {
      console.log("views=jenkins: saveRequirement ", this.Requirement)
      this.Requirement.leesCode = "123"
      requirementAddOrUpdate(this.Requirement).then(res => {
        this.$message.success('软件需求配置保存成功')
      }).catch(err => {
        // console.log("views=jenkins: saveRequirement 保存失败", err)
        // this.$message.error('保存失败: ' + err.message)
      })
    },

    onRepoChange(value) {
      // const selected = this.repoList.find(j => j.name === val);
      // console.log("onRepoChange: ", val)
      // this.config.repo = val
      // 获取当前输入的值
      const val = this.config.repo;

      // 如果输入值不为空，并且列表中不存在，就加入列表
      if (val && !this.repoList.find(r => r.name === val)) {
        this.repoList.push({ id: val, name: val });
      }
    },
    testConnection() {
      this.$message.success('连接成功')
    },
    triggerBuild() {
      this.buildStatus = 'running'
      this.activeStep = 1
      this.$message.info('构建已触发')
      // TODO: 调用 Jenkins API

      let jenkinsPipeline = {
        'gitRepo': '',
        'gitBranch': '',
        'appVersion': '',
        'stage': 'all'
      }
      buildProject(jenkinsPipeline)
    },
    getBuildStatus() {
      // TODO: 请求 Jenkins API，更新 activeStep 和 buildStatus
      this.activeStep = Math.floor(Math.random() * 4) // demo
      this.buildStatus = ['running', 'success', 'failed'][Math.floor(Math.random() * 3)]
    }
  }
}
</script>

<style scoped>
.mb-3 {
  margin-bottom: 20px;
}

.flex-center {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  font-weight: bold;
  font-size: 16px;
  color: #409EFF;
  background: #f5f7fa;
  padding: 8px 12px;
  border-radius: 4px;
}

.header-title {
  font-size: 15px;
}

.action-row {
  margin-top: 10px;
}

.flex-end {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
</style>
