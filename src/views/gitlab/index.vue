<!--
文件: GitlabCherryPick.vue
说明: 前端单文件组件 (Vue 2 / Vue CLI) 使用 element-ui 实现，负责展示仓库提交并调用后端接口执行 cherry-pick。

注意: 实际进行 git 操作需要后端（示例也包含 Node/Express 后端）。前端仅作为 UI 与后端通信。
-->
<template>
    <div class="git-sync-container" style="padding: 20px;">
        <el-card>
            <div slot="header">
                <span>代码同步 — 从 A 仓库 cherry-pick 到 B 仓库</span>
            </div>

            <el-form :model="form" label-width="120px" size="small">
                <el-row :gutter="20">
                    <el-col :span="12">
                        <el-form-item label="源仓库 (A)">
                            <el-input v-model="form.repoA" placeholder="git@gitlab.com:group/repoA.git 或 https://..." />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="目标仓库 (B)">
                            <el-input v-model="form.repoB" placeholder="git@gitlab.com:group/repoB.git 或 https://..." />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row :gutter="20">
                    <el-col :span="12">
                        <el-form-item label="Private Token">
                            <el-input v-model="form.token" placeholder="GitLab Personal Access Token" show-password />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="分支 (A -> B)">
                            <el-input v-model="form.branchB" placeholder="目标仓库的目标分支，例如 main" />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="24">
                        <el-button type="primary" :loading="loading.commits" @click="fetchCommits">读取源仓库提交记录</el-button>
                        <el-button @click="clear">清除</el-button>
                    </el-col>
                </el-row>
            </el-form>

            <el-divider></el-divider>

            <div v-if="commits.length">
                <el-table :data="commits" style="width: 100%" stripe>
                    <el-table-column prop="short_id" label="SHA" width="120">
                        <template slot-scope="scope">{{ scope.row.short_id }}</template>
                    </el-table-column>
                    <el-table-column prop="title" label="提交信息" />
                    <el-table-column prop="author_name" label="作者" width="120" />
                    <el-table-column prop="created_at" label="提交时间" width="180" />
                    <el-table-column label="操作" width="220">
                        <template slot-scope="scope">
                            <el-button size="mini" @click="showDiff(scope.row)">查看详情</el-button>
                            <el-button type="success" size="mini"
                                :loading="loading.cherry && cherryTarget === scope.row.id"
                                @click="cherryPick(scope.row)">cherry-pick 到 B</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>

            <el-dialog title="提交详情" :visible.sync="dialogVisible" width="60%">
                <pre style="white-space: pre-wrap;">{{ selectedCommitDetail }}</pre>
                <span slot="footer" class="dialog-footer">
                    <el-button @click="dialogVisible = false">关闭</el-button>
                </span>
            </el-dialog>

            <el-footer style="margin-top: 12px;">
                <div v-if="lastResult" style="word-break: break-word;">
                    <strong>最后结果：</strong>
                    <div>{{ lastResult }}</div>
                </div>
            </el-footer>
        </el-card>
    </div>
</template>

<script>
export default {
    name: 'GitlabCherryPick',
    data() {
        return {
            form: {
                repoA: '',
                repoB: '',
                token: '',
                branchB: 'main'
            },
            commits: [],
            selectedCommitDetail: '',
            dialogVisible: false,
            loading: {
                commits: false,
                cherry: false
            },
            cherryTarget: null,
            lastResult: ''
        }
    },
    methods: {
        clear() {
            this.commits = []
            this.lastResult = ''
        },
        async fetchCommits() {
            if (!this.form.repoA || !this.form.token) {
                this.$message.warning('请填写源仓库地址和 Personal Access Token。')
                return
            }
            this.loading.commits = true
            this.commits = []
            try {
                // 调用后端 API 获取提交列表
                const res = await this.$axios.post('/api/gitlab/commits', {
                    repo: this.form.repoA,
                    token: this.form.token
                })
                if (res && res.data) {
                    this.commits = res.data
                }
            } catch (err) {
                console.error(err)
                this.$message.error('获取提交失败：' + (err.response && err.response.data ? err.response.data.message : err.message))
            } finally {
                this.loading.commits = false
            }
        },
        async showDiff(commit) {
            // 获取提交详情
            try {
                const res = await this.$axios.post('/api/gitlab/commit', { repo: this.form.repoA, token: this.form.token, sha: commit.id })
                this.selectedCommitDetail = JSON.stringify(res.data, null, 2)
                this.dialogVisible = true
            } catch (err) {
                this.$message.error('获取提交详情失败：' + err.message)
            }
        },
        async cherryPick(commit) {
            if (!this.form.repoB || !this.form.branchB) {
                this.$message.warning('请填写目标仓库地址和目标分支。')
                return
            }
            this.loading.cherry = true
            this.cherryTarget = commit.id
            this.lastResult = ''
            try {
                const payload = {
                    fromRepo: this.form.repoA,
                    toRepo: this.form.repoB,
                    token: this.form.token,
                    sha: commit.id,
                    targetBranch: this.form.branchB
                }
                const res = await this.$axios.post('/api/git/cherry-pick', payload, { timeout: 120000 })
                this.lastResult = res.data.message || '操作完成'
                if (res.data.success) {
                    this.$message.success('cherry-pick 成功')
                } else {
                    this.$message.error('cherry-pick 失败：' + (res.data.message || '未知错误'))
                }
            } catch (err) {
                console.error(err)
                this.$message.error('cherry-pick 出错：' + err.message)
                this.lastResult = err.response && err.response.data ? JSON.stringify(err.response.data) : err.message
            } finally {
                this.loading.cherry = false
                this.cherryTarget = null
            }
        }
    }
}
</script>

<style scoped>
.git-sync-container {
    max-width: 1100px;
    margin: 0 auto
}
</style>