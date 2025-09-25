<!-- <template>
    <el-card shadow="hover">
        <div slot="header">项目甘特图</div>
        <div ref="gantt"></div>
    </el-card>
</template>

<script>
import Gantt from "frappe-gantt";
import "frappe-gantt/dist/frappe-gantt.css";

export default {
    name: "ProjectGantt",
    data() {
        return {
            tasks: [
                {
                    id: "Task 1",
                    name: "需求分析",
                    start: "2025-09-20",
                    end: "2025-09-25",
                    progress: 80,
                    custom_class: "person-a", // A人员
                },
                {
                    id: "Task 2",
                    name: "界面设计",
                    start: "2025-09-22",
                    end: "2025-09-28",
                    progress: 50,
                    custom_class: "person-b", // B人员
                },
                {
                    id: "Task 3",
                    name: "后端开发",
                    start: "2025-09-26",
                    end: "2025-10-05",
                    progress: 30,
                    custom_class: "person-c", // C人员
                },
            ],
        };
    },
    mounted() {
        new Gantt(this.$refs.gantt, this.tasks, {
            view_mode: "Day",
            language: "zh",
            custom_popup_html: (task) => {
                return `
          <div class="details-container">
            <h5>${task.name}</h5>
            <p>进度: ${task.progress}%</p>
          </div>
        `;
            },
        });
    },
};
</script>

<style>
/* 不同人员任务条颜色 */
.person-a .bar {
    fill: #409EFF;
}

/* 蓝色 */
.person-b .bar {
    fill: #67C23A;
}

/* 绿色 */
.person-c .bar {
    fill: #E6A23C;
}

/* 橙色 */

/* 鼠标悬停效果 */
.bar:hover {
    opacity: 0.8;
}
</style> -->
