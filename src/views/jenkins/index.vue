<template>
  <el-container>
    <el-header style="font-size: 20px; font-weight: bold">
      软件需求管理平台
    </el-header>

    <el-main>
      <!-- 上：配置区 -->
      <!-- 远程电脑 配置 -->
      <el-card v-if="showRemoteConfig" shadow="hover" class="mb-3">
        <div slot="header" class="card-header">
          <i class="el-icon-s-platform"></i>
          <span>远程测试配置</span>
          <el-tag type="success" size="mini" class="ml-2">实验环境</el-tag>
        </div>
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
            <el-col :span="2.5" class="flex-center">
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

      <!-- 下：构建阶段 -->
      <el-card shadow="hover">
        <div slot="header">
          构建进度
          <el-tag :type="buildStatusTag" style="margin-left: 10px">{{ buildStatusText }}</el-tag>
        </div>
        <div style="margin-bottom: 15px">
          <el-button type="success" @click="triggerBuild">触发构建</el-button>
          <el-button @click="getStatus">刷新状态</el-button>
          <el-button type="info" @click="queryLogs">查看日志</el-button>
        </div>
        <!-- wait / process / finish / error / success -->
        <el-steps :active="activeStep" finish-status="success" align-center :process-status="activeStepStatus">
          <el-step title="软件开发" description="软件内部开发"></el-step>
          <el-step title="代码合并" description="开发分支与主分支合并"></el-step>
          <el-step title="软件测试" description="软件内部测试，验证功能"></el-step>
          <el-step title="软件部署" description="软件打包到服务器"></el-step>
          <el-step title="上机测试" description="软件安装包传送到测试机器"></el-step>
          <el-step title="现场验证" description="客户现场功能验证"></el-step>
        </el-steps>
        <!-- 条件渲染按钮 -->
        <div v-if="showActionButtons" style="margin-top: 20px; text-align: center;">
          <el-button type="success" @click="handlePass">通过</el-button>
          <el-button type="danger" @click="handleFail">不通过</el-button>
        </div>

        <!-- 已提交构建的需求（居中 + 蓝色文字 + el-tag + 退出按钮） -->
        <div v-if="submittedRequirements.length > 0" class="submitted-center">
          <div v-for="r in submittedRequirements" :key="r.id" class="submitted-text">
            <el-tag type="primary" effect="dark" size="small">{{ r.leesCode }}</el-tag>
            <span class="info">{{ r.title }} ｜ 开发: {{ r.developerName }} ｜ 测试: {{ r.testerName }}</span>
            <el-button type="danger" size="mini" plain @click="removeFromSubmitted(r)">退出构建</el-button>
          </div>
        </div>


        <!-- 上：已提交构建的需求 -->
        <!-- <el-table v-if="submittedRequirements.length > 0" :data="submittedRequirements"
          style="width: 100%; margin-bottom: 20px;">
          <el-table-column prop="machineID" label="机台编号" width="120"></el-table-column>
          <el-table-column prop="leesCode" label="LEES编号" width="120"></el-table-column>
          <el-table-column prop="title" label="需求名称" width="200"></el-table-column>
          <el-table-column prop="developerName" label="开发" width="100"></el-table-column>
          <el-table-column prop="testerName" label="测试" width="100"></el-table-column>
          <el-table-column label="操作" width="120">
            <template slot-scope="scope">
              <el-button type="danger" size="mini" @click="removeFromSubmitted(scope.row)">
                退出构建
              </el-button>
            </template>
</el-table-column>
</el-table> -->

        <!-- 不通过原因对话框 -->
        <el-dialog title="输入不通过原因" :visible.sync="dialogVisible">
          <el-input type="textarea" v-model="failReason" placeholder="请输入不通过原因" rows="4"></el-input>
          <span slot="footer" class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="submitFailReason">提交</el-button>
          </span>
        </el-dialog>
      </el-card>


      <!-- 在 el-card 软件需求列表 上方新增 -->
      <!-- <el-card shadow="hover" class="mb-3" v-if="submittedRequirements.length > 0">
        <div slot="header">
          已提交构建的需求
        </div>

        <el-table :data="submittedRequirements" style="width: 100%">
          <el-table-column prop="machineID" label="机台编号" width="120"></el-table-column>
          <el-table-column prop="leesCode" label="LEES编号" width="120"></el-table-column>
          <el-table-column prop="title" label="需求名称" width="200"></el-table-column>
          <el-table-column prop="developerName" label="开发" width="100"></el-table-column>
          <el-table-column prop="testerName" label="测试" width="100"></el-table-column>
          <el-table-column label="操作" width="120">
            <template slot-scope="scope">
              <el-button type="danger" size="mini" @click="removeFromSubmitted(scope.row)">
                退出构建
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card> -->


      <!-- 在 el-main 最下方，构建区之后 -->
      <el-card shadow="hover" class="mb-3">
        <div slot="header">
          软件需求列表
          <el-button type="primary" @click="submitSelectedRequirements" style="margin-left: 30px">
            提交选中需求构建
          </el-button>
        </div>

        <el-table :data="requirementList" style="width: 100%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55"></el-table-column>

          <el-table-column prop="machineID" label="机台编号" width="120"></el-table-column>

          <el-table-column prop="leesCode" label="LEES编号" width="120"></el-table-column>

          <el-table-column prop="title" label="需求名称" width="200"></el-table-column>

          <el-table-column prop="developerName" label="软件开发" width="100"></el-table-column>

          <el-table-column prop="testerName" label="软件测试" width="100"></el-table-column>

          <el-table-column prop="testerName" label="上机测试" width="100"></el-table-column>
        </el-table>

        <div style="margin-top: 10px; text-align: right;">

        </div>
      </el-card>
    </el-main>


    <!-- 日志弹窗 -->
    <el-dialog title="构建日志" :visible.sync="showLog" width="80%">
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
import { queryIPConfig, addOrUpdate, buildProject, getBuildNumber, getBuildStatus, getLogs, queryStatus } from '@/api/Jenkins'
import { requirementAddOrUpdate, requirementQuery, updateStep } from '@/api/requirement'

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
      showRemoteConfig: false,
      repoList: [
        { id: 1, name: 'project-A' },
        { id: 2, name: 'project-B' }
      ],
      logParams: {
        offset: 0,
        full: true
      },
      branchList: ['master', 'dev', 'feature-x'],
      activeStep: 0, //当前步骤
      activeStepStatus: 'finish',
      dialogVisible: false,
      failReason: '',
      buildStatus: 'idle', // idle, running, success, failed
      buildLog: '暂无日志',
      visibleLogs: [], // 分片展示
      showLog: false,
      requirementList: [], // 新增：软件需求列表
      selectedRequirements: [], // 选中的需求
      submittedRequirements: [] // 已提交构建的需求
    }
  },
  created() {
    this.getIPConfig()
    this.getRequirementList() // 获取列表
  },
  watch: {
    buildLog(newVal) {
      // 每次切割一部分出来显示
      this.visibleLogs = newVal.split("\n").slice(-1000);
    }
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
    },
    // 需要显示按钮的阶段：软件测试(2)、上机测试(4)、现场验证(5)
    showActionButtons() {
      return [2, 4, 5].includes(this.activeStep)
    }
  },
  methods: {
    //
    async queryLogs() {
      const res = await getLogs(this.logParams);
      console.log("queryLogs")
      this.buildLog = res.logs
      this.showLog = true;
    },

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
      }).catch(err => {
        this.$message.error('获取IPConfig数据失败: ' + err.message)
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
      let length = this.selectedRequirements.length

      if (length == 0) {
        this.$message.warning('请先选择至少一个需求')
        return
      }

      if (length > 1) {
        this.$message.warning('请选择一个需求，目前只支持一个需求构建')
        return
      }

      let requirement = this.selectedRequirements[0]
      let step = requirement.status

      let jenkinsPipeline = {
        'gitRepo': requirement.gitRepo,
        'gitBranch': requirement.gitBranch,
        'appVersion': '',
        'stage': 'all'
      }
      if (step === 0) {
        this.activeStep = 2
        this.buildStatus = 'running'
        updateStep({ 'requirementId': requirement.id, 'step': this.activeStep })
        console.log('triggerBuild', res)
      } else if (step === 2) {
        //软件测试阶段
        this.buildStatus = 'running'
      } else if (step === 3) {
        //软件部署阶段
        jenkinsPipeline.stage = 'build'
        this.startBuild(jenkinsPipeline)

      } else if (step == 4) {
        //TODO:上机测试需要软件安装包正确传递到机器后再显示通过、不通过选项
        jenkinsPipeline.stage = 'package'
        this.startBuild(jenkinsPipeline)

      }
      // this.buildStatus = 'running'
      // this.activeStep = 1
      // this.$message.info('构建已触发')
      // TODO: 调用 Jenkins API


      // buildProject(jenkinsPipeline)
    },

    async startBuild(jenkinsPipeline) {
      console.log("startBuild")
      const queueId = await buildProject(jenkinsPipeline);
      console.log("startBuild queueId:", queueId)
      let buildNumber = null;
      const checkQueue = setInterval(async () => {
        if (!buildNumber) {
          buildNumber = await getBuildNumber({ 'queueId': queueId });
          console.log("startBuild buildNumber:", buildNumber)
          if (buildNumber) {
            clearInterval(checkQueue);
            this.pollBuildStatus('', buildNumber);
          }
        }
      }, 3000);
    },

    handlePass() {
      // 点击通过，进入下一步
      if (this.activeStep < 5) {
        updateStep({ 'requirementId': this.selectedRequirements[0].id, 'step': this.activeStep + 1 }).then(res => {
          this.activeStep++
          if (this.activeStep == 4) {
            this.showRemoteConfig = true;
          } else {
            this.showRemoteConfig = false;
          }
        })
      } else {
        this.activeStepStatus = 'success'
      }
      // 更新需求步骤，记录需求操作日志

    },

    /**
     * 异步轮询状态
     * 返回 
     * building : bool
     * result: string (SUCCESS / FAILURE / ABORTED)
     */
    async pollBuildStatus(jobName, buildNumer) {
      const timer = setInterval(async () => {
        let params = {
          'jobName': '',
          'buildNumber': buildNumer
        }
        const status = await getBuildStatus(params);
        console.log('pollBuildStatus:', status)
        if (!status.building) {
          console.log('pollBuildStatus:', status.building)
          // this.buildInfo = status;
          if (status.result === 'SUCCESS') {
            updateStep({ 'requirementId': this.selectedRequirements[0].id, 'step': this.activeStep + 1 }).then(res => {
              this.activeStep++
              this.activeStepStatus = 'running'
            })
          } else {
            this.activeStepStatus = 'error'
          }


          clearInterval(timer)
        }
      }, 5000);
    },

    getStatus() {
      // TODO: 请求 Jenkins API，更新 activeStep 和 buildStatus
      // this.activeStep = Math.floor(Math.random() * 4) // demo
      // this.buildStatus = ['running', 'success', 'failed'][Math.floor(Math.random() * 3)]

      queryStatus({ 'step': this.activeStep }).then(res => {
        if (res.result == 'FAILURE') {
          this.activeStepStatus = 'error'
        } else {
          if (this.activeStep < 5) {
            this.activeStep++
          } else {
            this.activeStepStatus = 'success'
          }
        }
      })

    },
    handleFail() {
      // 点击不通过，弹出对话框
      this.dialogVisible = true
    },
    submitFailReason() {
      console.log('失败原因:', this.failReason)
      this.dialogVisible = false
      this.activeStepStatus = 'error' // 当前步骤标记为失败
      //记录需求操作日志
    },

    getRequirementList() {
      let params = {}
      requirementQuery(params).then(res => {
        console.log("requirementQuery:", res)
        this.requirementList = res
      }).catch(err => {
        this.$message.error('获取IPConfig数据失败: ' + err.message)
      })
    },

    handleSelectionChange(val) {
      this.selectedRequirements = val
      console.log('选中需求：', this.selectedRequirements)
    },

    submitSelectedRequirements() {
      let length = this.selectedRequirements.length

      if (length == 0) {
        this.$message.warning('请先选择至少一个需求')
        return
      }

      if (length > 1) {
        this.$message.warning('请选择一个需求，目前只支持一个需求构建')
        return
      }
      //更新当前需求状态
      let requirement = this.selectedRequirements[0]

      // 从 requirementList 移除
      this.requirementList = this.requirementList.filter(r => r.id !== requirement.id)

      // 加入到 submittedRequirements
      this.submittedRequirements.push(requirement)
      // 更新当前需求状态
      this.activeStep = requirement.status
      if (this.activeStep == 4) {
        this.showRemoteConfig = true;
      }
      this.$message.success('需求已提交构建')
    },
    removeFromSubmitted(requirement) {
      // 从 submittedRequirements 移除
      this.submittedRequirements = this.submittedRequirements.filter(r => r.id !== requirement.id)

      // 放回 requirementList
      this.requirementList.push(requirement)

      this.$message.info('需求已退出构建')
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



.submitted-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 15px 0;
  gap: 8px;
}

.submitted-text {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #409EFF;
  /* 蓝色 */
  font-size: 15px;
  font-weight: 500;
}

.submitted-text .dot {
  font-size: 14px;
}

.submitted-text .info {
  min-width: 350px;
  text-align: center;
}
</style>
