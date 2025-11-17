<template>
    <el-container style="padding: 20px;">
        <el-header style="font-size: 22px; font-weight: bold;">工具箱总览</el-header>

        <el-main>
            <!-- 软件工程部 -->
            <section>
                <h2 class="section-title">🧩 软件工程部</h2>
                <el-row :gutter="20">
                    <el-col :span="6" v-for="item in softwareTools" :key="item.name">
                        <div @click="goTo(item.path)">
                            <el-card shadow="hover" class="tool-card">
                                <div class="tool-icon">
                                    <i :class="item.icon"></i>
                                </div>
                                <div class="tool-info">
                                    <h3>{{ item.name }}</h3>
                                    <p>{{ item.desc }}</p>
                                </div>
                            </el-card>
                        </div>

                    </el-col>
                </el-row>
            </section>

            <!-- 电气工程部 -->
            <section>
                <h2 class="section-title">⚡ 电气工程部</h2>
                <el-row :gutter="20">
                    <el-col :span="6" v-for="item in electricalTools" :key="item.name">
                        <div @click="goTo(item.path)">
                            <el-card shadow="hover" class="tool-card">
                                <div class="tool-icon">
                                    <i :class="item.icon"></i>
                                </div>
                                <div class="tool-info">
                                    <h3>{{ item.name }}</h3>
                                    <p>{{ item.desc }}</p>
                                </div>
                            </el-card>
                        </div>
                    </el-col>
                </el-row>
            </section>

            <!-- 机械工程部 -->
            <section>
                <h2 class="section-title">⚙️ 机械工程部</h2>
                <el-row :gutter="20">
                    <el-col :span="6" v-for="item in mechanicalTools" :key="item.name">
                        <div @click="goTo(item.path)">
                            <el-card shadow="hover" class="tool-card">
                                <div class="tool-icon">
                                    <i :class="item.icon"></i>
                                </div>
                                <div class="tool-info">
                                    <h3>{{ item.name }}</h3>
                                    <p>{{ item.desc }}</p>
                                </div>
                            </el-card>
                        </div>
                    </el-col>
                </el-row>
            </section>

            <!-- 通用功能 -->
            <section>
                <h2 class="section-title">📁 通用功能</h2>
                <el-row :gutter="20">
                    <el-col :span="6" v-for="item in commonTools" :key="item.name">
                        <div @click="goTo(item.path)">
                            <el-card shadow="hover" class="tool-card">
                                <div class="tool-icon">
                                    <i :class="item.icon"></i>
                                </div>
                                <div class="tool-info">
                                    <h3>{{ item.name }}</h3>
                                    <p>{{ item.desc }}</p>
                                </div>
                            </el-card>
                        </div>
                    </el-col>
                </el-row>
            </section>
        </el-main>
    </el-container>
</template>

<script>
export default {
    name: 'Toolbox',
    data() {
        return {
            softwareTools: [
                { name: '在线 PCN', icon: 'el-icon-monitor', desc: '项目变更通知与审核管理', path: '/pcn' },
                { name: '软件提测', icon: 'el-icon-upload', desc: '提测申请与状态跟踪', path: '/test-submit' },
                { name: '软件部署配置', icon: 'el-icon-upload', desc: 'Jenkins部署配置', path: '/test-submit' },
                { name: '运行日志分析', icon: 'el-icon-document', desc: '日志分析与错误统计', path: '/log-analysis' },
                { name: '调度可视化', icon: 'el-icon-data-analysis', desc: '任务调度状态可视化', path: '/scheduler' },
                { name: '版本追踪', icon: 'el-icon-connection', desc: 'Git 版本可视化对比', path: '/version-compare/index' },

            ],
            electricalTools: [
                { name: 'IO 点位配置', icon: 'el-icon-cpu', desc: '点位信号与电位配置', path: '/ioconfig/index' },
                { name: '阀岛管理', icon: 'el-icon-s-operation', desc: '阀岛与信号映射管理', path: '/valve-group/index' }
            ],
            mechanicalTools: [
                { name: '机台模型查看', icon: 'el-icon-view', desc: '查看机械3D模型与部件参数', path: '/machine-viewer' },
                { name: 'CAD 文件管理', icon: 'el-icon-folder', desc: '上传/下载 CAD 图纸', path: '/cad-files' }
            ],
            commonTools: [
                { name: '测试', icon: 'el-icon-document-copy', desc: '测试用', path: '/config-generate/index' },
                { name: '会议纪要', icon: 'el-icon-document-copy', desc: '会议记录与任务追踪', path: '/meeting' },
                { name: '需求管理', icon: 'el-icon-s-claim', desc: '部门需求与任务分配', path: '/requirement-pool' },
                { name: '知识库', icon: 'el-icon-notebook-2', desc: '技术文档与操作手册', path: '/knowledge' },
                { name: '机台管理', icon: 'el-icon-s-platform', desc: '管理机台信息、状态，机台出货', path: '/machine-management' }
            ]
        }
    },
    methods: {
        goTo(path) {
            console.log(path)
            this.$router.push(path)
        }
    }
}
</script>

<style scoped>
.section-title {
    font-size: 18px;
    font-weight: 600;
    margin: 20px 0 10px;
}

.tool-card {
    cursor: pointer;
    transition: transform 0.2s;
    text-align: center;
    border-radius: 12px;
    min-height: 150px;
}

.tool-card:hover {
    transform: translateY(-4px);
}

.tool-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 15px;
    color: #409EFF;
    font-size: 30px;
}

.tool-info h3 {
    margin: 10px 0 5px;
    font-size: 16px;
}

.tool-info p {
    color: #666;
    font-size: 13px;
    line-height: 1.4;
}
</style>
