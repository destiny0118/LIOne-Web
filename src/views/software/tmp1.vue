<template>
    <el-container style="padding: 20px;">
        <el-header style="font-size: 20px; font-weight: bold;">
            软件安装包归档管理
        </el-header>

        <el-main>
            <!-- 搜索与筛选区 -->
            <div style="margin-bottom: 15px; display: flex; gap: 10px; align-items: center;">
                <el-input v-model="searchKeyword" placeholder="搜索需求或版本号..." clearable style="width: 250px;" />
                <el-select v-model="statusFilter" placeholder="构建状态" clearable style="width: 150px;">
                    <el-option label="成功" value="SUCCESS" />
                    <el-option label="失败" value="FAILURE" />
                </el-select>
                <el-button type="primary" @click="fetchBuilds">查询</el-button>
            </div>

            <!-- 安装包列表 -->
            <el-card v-for="pkg in filteredPackages" :key="pkg.buildId" shadow="hover" class="mb-3">
                <div slot="header" style="display: flex; justify-content: space-between; align-items: center;">
                    <span>
                        <el-tag :type="pkg.status === 'SUCCESS' ? 'success' : 'danger'" style="margin-right: 10px;">
                            {{ pkg.status === 'SUCCESS' ? '成功' : '失败' }}
                        </el-tag>
                        {{ pkg.version }} — 打包人：{{ pkg.builder }} （{{ pkg.buildTime }}）
                    </span>
                    <div>
                        <el-button v-if="pkg.packageUrl" type="primary" size="small"
                            @click="download(pkg.packageUrl)">下载</el-button>
                        <el-button type="info" size="small" @click="viewLog(pkg)">查看日志</el-button>
                    </div>
                </div>

                <!-- 更新需求详情 -->
                <el-collapse>
                    <el-collapse-item title="查看版本更新详情">
                        <el-table :data="pkg.changelog" border stripe>
                            <el-table-column prop="requirementId" label="需求ID" width="120" />
                            <el-table-column prop="title" label="需求标题" />
                            <el-table-column prop="developer" label="开发人" width="120" />
                        </el-table>
                    </el-collapse-item>
                </el-collapse>
            </el-card>
        </el-main>
    </el-container>
</template>

<script>
export default {
    data() {
        return {
            packages: [
                {
                    "version": "v1.0.3",
                    "buildId": 152,
                    "buildTime": "2025-10-13 10:45:00",
                    "builder": "Destiny",
                    "status": "SUCCESS",
                    "packageUrl": "/downloads/app_v1.0.3.zip",
                    "changelog": [
                        {
                            "requirementId": "REQ-0123",
                            "title": "新增点位互锁配置模块",
                            "developer": "张三"
                        },
                        {
                            "requirementId": "REQ-0125",
                            "title": "优化阀岛组显示性能",
                            "developer": "李四"
                        }
                    ]
                },
                {
                    "version": "v1.0.2",
                    "buildId": 147,
                    "buildTime": "2025-10-10 09:20:00",
                    "builder": "Destiny",
                    "status": "FAILURE",
                    "packageUrl": null,
                    "changelog": [
                        {
                            "requirementId": "REQ-0118",
                            "title": "修复Jenkins自动触发问题",
                            "developer": "王五"
                        }
                    ]
                }
            ]
            ,
            searchKeyword: '',
            statusFilter: ''
        };
    },
    computed: {
        filteredPackages() {
            console.log("version-compare")
            return this.packages.filter(pkg => {
                const matchKeyword =
                    pkg.version.includes(this.searchKeyword) ||
                    pkg.changelog.some(c => c.title.includes(this.searchKeyword));
                const matchStatus = this.statusFilter ? pkg.status === this.statusFilter : true;
                return matchKeyword && matchStatus;
            });
        }
    },
    methods: {
        async fetchBuilds() {
            // 模拟从后端加载 Jenkins 构建数据
            const res = await fetch('/api/build/packages');
            this.packages = await res.json();
        },
        download(url) {
            window.open(url);
        },
        viewLog(pkg) {
            this.$message.info(`查看 Jenkins 日志（构建ID: ${pkg.buildId}）`);
        }
    },
    mounted() {
        this.fetchBuilds();
    }
};
</script>

<style scoped>
.mb-3 {
    margin-bottom: 15px;
}
</style>
