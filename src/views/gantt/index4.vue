<template>
    <div style="padding: 10px">
        <more-search :searchdata="searchdata" :searchform="searchform" @submit="submit"
            :needChangeCard="true"></more-search>
        <!-- 甘特图组件 -->
        <div style="padding: 10px;background-color: #fff;">
            <gantt v-loading="tableLoading" :ganttData="ganttData" :dateType="searchform.DataType"
                @rowDbClick="ganttDbClick"></gantt>

            <div style="margin-top: 10px;text-align: right;">
                <el-pagination @current-change="handleCurrentChange" @size-change="handleSizeChange"
                    :current-page="page" background layout="total, sizes,prev, pager, next" :page-size="pageSize"
                    :total="total" :page-sizes="[30, 50, 100, 200]">
                </el-pagination>
            </div>
        </div>
        <!-- 详情弹窗 -->
        <el-drawer title="任务详情" :visible.sync="leftDialogVisible" direction="rtl">
            <div style="padding: 20px;border-top: 1px #ccc solid;">
                <div style="display: flex;flex-wrap: wrap;">
                    <div v-for="propItem in detailProp" :style="propItem.width > 200 ? 'width:100%' : 'width: 50%'"
                        :key="propItem.prop" class="text item">
                        <div
                            style="width: 110px;text-align: center;color:#94999F; border: 1px #EBEEF5 solid;flex-shrink: 0;padding: 5px;background-color: #FAFAFA;padding-left: 10px; display: flex;align-items: center;">
                            {{ propItem.label }}
                        </div>
                        <div style="border: 1px #EBEEF5 solid;padding: 5px 0 5px 10px;overflow: hidden;width: 100%;">
                            <div class="wordhidden">
                                <span v-if="propItem.formatter">
                                    <div v-html="propItem.formatter(detailData[propItem.prop])"></div>
                                </span>
                                <span v-else>{{ detailData[propItem.prop] }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </el-drawer>
    </div>
</template>

<script>
// import moreSearch from '@/components/moreSearch.vue';
import gantt from '@/components/ganttPerson.vue';
// import { GetList, GetUsers, GetAllDepts, GetAllPosts, GetProjectList } from '@/api/personUtilSituation.js';
export default {
    components: { gantt },
    data() {
        return {
            tableLoading: false,
            page: 1,
            total: 0,
            pageSize: 30,
            leftDialogVisible: false,
            detailData: {},
            detailProp: [
                {
                    label: '任务名称',
                    prop: 'text',
                    width: 300
                },
                {
                    label: '项目名称',
                    prop: 'project',
                    width: 300
                },
                {
                    label: '项目成员',
                    prop: 'personName',
                    width: 300
                },
                {
                    label: '成员部门',
                    prop: 'departmentName',
                    width: 300
                },
                {
                    label: '成员岗位',
                    prop: 'postName',
                    width: 300
                },
                {
                    label: '开始日期',
                    prop: 'start_date',
                    width: 300,
                    formatter: (val) => {
                        return `<div>${this.formatDate(val)}</div>`
                    }
                },
                {
                    label: '结束日期',
                    prop: 'end_date',
                    width: 300,
                    formatter: (val) => {
                        return `<div>${this.formatDate(val)}</div>`
                    }
                },
                {
                    label: '任务状态',
                    prop: 'status',
                    width: 300,
                    formatter: (val) => {
                        switch (val) {
                            case '400': // 已完成
                                return `<div style="color: #13C400; font-weight: 700;">已完成</div>`;
                            case '100': // 未开始
                                return `<div style="color: #9a9a9a; font-weight: 700;">未开始</div>`;
                            case '200': // 进行中
                                return `<div style="color: #3A84FF; font-weight: 700;">进行中</div>`;
                            case '300': // 暂停
                                return `<div style="color: #FF7700; font-weight: 700;">暂停</div>`;
                            default: // 已终止 500
                                return `<div style="color: #FE0000; font-weight: 700;">已终止</div>`;
                        }
                    }
                }
            ],
            ganttData: [],
            searchdata: [
                {
                    label: '展示形式',
                    type: 'select',
                    key: 'DataType',
                    shortcut: true,
                    options: [
                        {
                            label: '年',
                            value: 'year'
                        },
                        {
                            label: '月',
                            value: 'month'
                        },
                        {
                            label: '日',
                            value: 'day'
                        }
                    ]
                    // namei18n: 'CommercialQuotationNumber',
                },
                {
                    label: '日期范围',
                    type: 'datepicker',
                    options: [],
                    key: 'Date',
                    shortcut: true
                },
                {
                    label: '项目名称',
                    type: 'select',
                    key: 'ProjectId',
                    shortcut: true,
                    options: []
                    // namei18n: 'CommercialQuotationNumber',
                },
                {
                    label: '项目成员',
                    type: 'select',
                    key: 'PersonId',
                    shortcut: false,
                    options: []
                    // namei18n: 'CommercialQuotationNumber',
                },
                {
                    label: '岗位名称',
                    type: 'select',
                    key: 'PostName',
                    shortcut: false,
                    options: []
                    // namei18n: 'CommercialQuotationNumber',
                },
                {
                    label: '部门名称',
                    type: 'select',
                    key: 'DepartmentName',
                    shortcut: false,
                    options: []
                    // namei18n: 'CommercialQuotationNumber',
                }
            ],
            searchform: {
                DataType: 'day',
                Date: [],
                ProjectId: '',
                PersonId: '',
                PostName: '',
                DepartmentName: ''
            },
            page: 1
        };
    },
    mounted() {
        this.getSelectList();
        this.getList();
    },
    methods: {
        ganttDbClick(id) {
            console.log('接收到', id);
            let clickRow = this.ganttData.filter((item) => {
                return item.id === id;
            });
            console.log('点击了', clickRow);
            this.detailData = clickRow[0];
            if (!this.detailData.project) return
            this.leftDialogVisible = true;
        },
        submit(val) {
            this.searchform = val;
            this.page = 1;
            this.getList();
        },
        getList() {
            this.tableLoading = true
            this.ganttData = [];
            let para = {
                Start: this.searchform.Date ? this.searchform.Date[0] : '',
                End: this.searchform.Date ? this.searchform.Date[1] : '',
                ProjectId: this.searchform.ProjectId,
                PersonId: this.searchform.PersonId,
                PostName: this.searchform.PostName,
                SkipCount: (this.page - 1) * this.pageSize,
                MaxResultCount: this.pageSize
            };
            GetList(para).then((res) => {
                this.total = res.response.totalCount;
                let data = res.response.items;
                let arr = [];
                data.forEach((item) => {
                    // 父节点
                    arr.push({
                        id: item.id,
                        text: item.projectName, // 第一项 项目名称
                        task: item.finishedCount + ' / ' + item.totalCount, // 项目任务数字
                        start_date: item.tasks[0].planStartDate + ' 00:00',
                        end_date: item.tasks[0].planStartDate + ' 00:00',
                        progress: 1,
                        open: true,
                        person: item.personName
                    });
                    // 子节点
                    if (item.tasks) {
                        item.tasks.forEach((task) => {
                            arr.push({
                                id: task.id,
                                text: task.taskName,
                                start_date: task.planStartDate + ' 00:00',
                                end_date: task.planFinishDate + ' 23:59',
                                progress: 1,
                                parent: item.id,
                                status: task.status,
                                project: item.projectName,
                                departmentName: item.departmentName,
                                personName: item.personName,
                                postName: item.postName
                            });
                        });
                    }
                });
                this.ganttData = arr;
                this.tableLoading = false
            }).catch(rej => {
                this.tableLoading = false
            });
        },
        handleCurrentChange(val) {
            this.page = val
            this.getList()
        },
        handleSizeChange(val) {
            this.page = 1
            this.pageSize = val
            this.getList()
        },
        getSelectList() {
            GetUsers().then((res) => {
                this.searchdata.forEach((item) => {
                    if (item.key === 'PersonId') {
                        item.options = res.response.map((item) => {
                            return {
                                value: item.id,
                                label: item.name
                            };
                        });
                    }
                });
            });
            GetAllDepts().then((res) => {
                this.searchdata.forEach((item) => {
                    if (item.key === 'DepartmentName') {
                        item.options = res.response.map((item) => {
                            return {
                                value: item.id,
                                label: item.name
                            };
                        });
                    }
                });
            });
            GetAllPosts().then((res) => {
                this.searchdata.forEach((item) => {
                    if (item.key === 'PostName') {
                        item.options = res.response.map((item) => {
                            return {
                                value: item.id,
                                label: item.name
                            };
                        });
                    }
                });
            });
            GetProjectList().then((res) => {
                this.searchdata.forEach((item) => {
                    if (item.key === 'ProjectId') {
                        item.options = res.response.map((item) => {
                            return {
                                value: item.id,
                                label: item.projectName
                            };
                        });
                    }
                });
            });
        },
        formatDate(date) {
            if (!date) return '';
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            // const hours = String(date.getHours()).padStart(2, '0');
            // const minutes = String(date.getMinutes()).padStart(2, '0');
            // const seconds = String(date.getSeconds()).padStart(2, '0');

            return `${year}-${month}-${day}`;
        }
    }
};
</script>

<style scoped>
.text {
    font-size: 13px;
}

.item {
    display: flex;
}
</style>