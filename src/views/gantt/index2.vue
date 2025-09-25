<!-- vue-ganttastic -->
<template>
    <el-card shadow="hover">
        <div slot="header">项目甘特图</div>
        <g-gantt-chart :tasks="tasks" :options="options" @task-date-change="onDateChange"
            @task-progress-change="onProgressChange">
            <template v-slot:task="{ task }">
                <div class="task-bar" :style="{ backgroundColor: personColorMap[task.assignee] || '#909399' }">
                    {{ task.label }}
                </div>
            </template>
        </g-gantt-chart>
    </el-card>
</template>

<script>
import "vue-ganttastic/dist/vue-ganttastic.css";
import { GGanttChart } from "vue-ganttastic";

export default {
    name: "ProjectGantt",
    components: { GGanttChart },
    data() {
        return {
            // 人员-颜色映射表
            personColorMap: {
                张三: "#409EFF",
                李四: "#67C23A",
                王五: "#E6A23C"
            },
            tasks: [
                {
                    id: 1,
                    label: "需求分析",
                    start: "2025-09-20",
                    end: "2025-09-25",
                    progress: 80,
                    assignee: "张三"
                },
                {
                    id: 2,
                    label: "界面设计",
                    start: "2025-09-22",
                    end: "2025-09-28",
                    progress: 50,
                    assignee: "李四"
                },
                {
                    id: 3,
                    label: "后端开发",
                    start: "2025-09-26",
                    end: "2025-10-05",
                    progress: 30,
                    assignee: "王五"
                }
            ],
            options: {
                chartStart: "2025-09-15",
                chartEnd: "2025-10-10",
                locale: "zh-CN",
                rowHeight: 40,
                barHeight: 25
            }
        };
    },
    methods: {
        // 拖拽修改日期回调
        onDateChange({ task, start, end }) {
            task.start = start;
            task.end = end;
            this.$message.success(`任务【${task.label}】已修改日期`);
        },
        // 修改进度回调
        onProgressChange({ task, progress }) {
            task.progress = progress;
            this.$message.success(`任务【${task.label}】进度改为 ${progress}%`);
        }
    }
};
</script>

<style scoped>
.task-bar {
    width: 100%;
    height: 100%;
    border-radius: 4px;
    color: #fff;
    font-size: 12px;
    text-align: center;
    line-height: 25px;
}
</style>
