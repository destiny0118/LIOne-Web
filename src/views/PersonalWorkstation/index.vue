<template>
    <el-container style="height: 100vh; padding: 20px;">
        <el-header style="font-size: 20px; font-weight: bold;">
            个人工作台
        </el-header>

        <el-main>
            <!-- 视图切换区 -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <el-date-picker v-model="currentDate" type="date" placeholder="选择日期" size="small" />
            </div>

            <el-row :gutter="20">
                <!-- 左侧：日历区域 -->
                <el-col :span="16">
                    <el-card shadow="hover">
                        <div slot="header" style="font-weight: bold;">本月需求视图</div>

                        <el-calendar v-model="currentDate">
                            <template #dateCell="{ data }">
                                <div style="text-align: left; padding: 4px;">
                                    <div>{{ data.day.split('-')[2] }}</div>

                                    <!-- ✅ 每日显示指定数量任务 -->
                                    <div class="task-title" v-for="item in limitedTasks(data.day)" :key="item.id">
                                        <el-tag size="mini" type="warning" style="margin-top: 2px; cursor: pointer;"
                                            @click="viewDetail(item)">
                                            {{ truncateName(item.name) }}
                                        </el-tag>
                                    </div>

                                    <!-- ✅ 超出部分显示“+N 更多” -->
                                    <div v-if="getTasksByDate(data.day).length > maxTasksPerDay"
                                        style="font-size: 12px; color: #999; margin-top: 2px; cursor: pointer;"
                                        @click="openMoreDialog(data.day)">
                                        +{{ getTasksByDate(data.day).length - maxTasksPerDay }} 更多
                                    </div>
                                </div>
                            </template>
                        </el-calendar>
                    </el-card>
                </el-col>

                <!-- 右侧：提醒事项 -->
                <el-col :span="8">
                    <el-card shadow="hover">
                        <div slot="header" style="font-weight: bold;">即将到期的需求 ⏰</div>
                        <el-timeline>
                            <el-timeline-item v-for="item in upcomingTasks" :key="item.id" :timestamp="item.deadline"
                                :color="getDeadlineColor(item.deadline)">
                                <el-tooltip :content="item.desc" placement="top">
                                    <div class="task-title" style="cursor: pointer;" @click="viewDetail(item)">
                                        {{ item.name }}
                                        <el-tag type="info" size="mini" style="margin-left: 6px;">{{ item.status
                                        }}</el-tag>
                                    </div>
                                </el-tooltip>
                            </el-timeline-item>
                        </el-timeline>
                    </el-card>
                </el-col>
            </el-row>

            <!-- ✅ “更多任务” 对话框 -->
            <el-dialog title="任务详情" :visible.sync="dialogVisible" width="500px">
                <div v-if="selectedDate">
                    <div style="font-weight: bold; margin-bottom: 8px;">
                        日期：{{ selectedDate }}
                    </div>

                    <el-table :data="getTasksByDate(selectedDate)" border size="small" style="width: 100%;">
                        <el-table-column prop="name" label="任务名称" min-width="150">
                            <template #default="scope">
                                <span style="cursor: pointer;" @click="viewDetail(scope.row)">
                                    {{ scope.row.name }}
                                </span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="status" label="状态" width="90">
                            <template #default="scope">
                                <el-tag :type="statusTagType(scope.row.status)">
                                    {{ scope.row.status }}
                                </el-tag>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>

                <div slot="footer" class="dialog-footer">
                    <el-button @click="dialogVisible = false">关闭</el-button>
                </div>
            </el-dialog>
        </el-main>
    </el-container>
</template>

<script>
export default {
    data() {
        return {
            currentDate: new Date(),
            maxTasksPerDay: 2, // ✅ 每天最多显示多少任务
            dialogVisible: false,
            selectedDate: null,

            tasks: [
                { id: 1, name: '需求A：前端页面开发', deadline: '2025-10-12', desc: '完成登录模块UI开发', status: '开发中' },
                { id: 2, name: '需求B：接口联调', deadline: '2025-10-10', desc: '与后端API对接测试', status: '待测试' },
                { id: 3, name: '需求C：Bug修复afawewtwteqtqwte', deadline: '2025-10-15', desc: '修复表单验证错误', status: '待修复' },
                { id: 4, name: '需求D：优化部署流程', deadline: '2025-10-12', desc: '改进CI/CD脚本', status: '进行中' },
                { id: 5, name: '需求E：性能测试', deadline: '2025-10-12', desc: '压测接口响应时间', status: '待执行' },
            ],
        };
    },
    computed: {
        upcomingTasks() {
            const now = new Date();
            return this.tasks
                .filter(t => new Date(t.deadline) >= now)
                .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
                .slice(0, 5);
        },
    },
    methods: {
        truncateName(name) {
            return name.length > 6 ? name.slice(0, 6) + '…' : name;
        },
        getTasksByDate(day) {
            return this.tasks.filter(t => t.deadline === day);
        },
        limitedTasks(day) {
            return this.getTasksByDate(day).slice(0, this.maxTasksPerDay);
        },
        getDeadlineColor(deadline) {
            const diff = (new Date(deadline) - new Date()) / (1000 * 3600 * 24);
            if (diff < 1) return 'red';
            if (diff < 3) return 'orange';
            return 'green';
        },
        viewDetail(task) {
            this.$alert(
                `${task.name}\n\n截止日期：${task.deadline}\n状态：${task.status}\n描述：${task.desc}`,
                '需求详情',
                { confirmButtonText: '确定' }
            );
        },
        openMoreDialog(day) {
            this.selectedDate = day;
            this.dialogVisible = true;
        },
        statusTagType(status) {
            switch (status) {
                case '已完成': return 'success';
                case '开发中': return 'warning';
                case '待测试': return 'info';
                case '待修复': return 'danger';
                default: return '';
            }
        },
    },
};
</script>

<style scoped>
.el-calendar {
    height: 600px;
}

.task-title {
    cursor: pointer;
    max-width: 300px;
    display: inline-block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    vertical-align: middle;
}
</style>
