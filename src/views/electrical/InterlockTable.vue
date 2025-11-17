<template>
    <div>
        <!-- Action / Limit 选择区 -->
        <div style="margin-bottom: 10px; display: flex; gap: 10px;">
            <!-- Action 选择 -->
            <div>
                <el-popover placement="bottom-start" width="auto" trigger="click" :visible.sync="panelVisibleActions"
                    popper-class="action-cascader-popover">
                    <el-cascader-panel v-model="table.selectedActionsTemp" :options="cascadeOptions"
                        :props="cascaderProps" class="action-cascader-panel" />
                    <div style="text-align: right; margin-top: 10px;">
                        <el-button size="small" @click="panelVisibleActions = false">取消</el-button>
                        <el-button size="small" type="primary" @click="confirmActionSelect">确定</el-button>
                    </div>

                    <template slot="reference">
                        <el-button type="primary" @click="panelVisibleActions = true">选择 Action 点位</el-button>
                    </template>
                </el-popover>
            </div>

            <!-- Limit 选择 -->
            <div>
                <el-popover placement="bottom-start" width="auto" trigger="click" :visible.sync="panelVisibleLimits"
                    popper-class="action-cascader-popover">
                    <el-cascader-panel v-model="table.selectedLimitsTemp" :options="cascadeOptions"
                        :props="cascaderProps" class="action-cascader-panel" />
                    <div style="text-align: right; margin-top: 10px;">
                        <el-button size="small" @click="panelVisibleLimits = false">取消</el-button>
                        <el-button size="small" type="primary" @click="confirmLimitSelect">确定</el-button>
                    </div>

                    <template slot="reference">
                        <el-button type="primary" @click="panelVisibleLimits = true">选择 Limit 点位</el-button>
                    </template>
                </el-popover>
            </div>
        </div>

        <!-- 表头 -->
        <el-table ref="table1" :show-header="false" :data="tableTitle" border stripe :style="{ marginTop: '-1px' }"
            :span-method="tableTitleSpanMethod" class="interlock-table">
            <el-table-column prop="condition" label="Condition" width="120" fixed></el-table-column>
            <el-table-column prop="signal" label="Signal Name" width="180" fixed></el-table-column>
            <el-table-column prop="description" label="Description" width="200"></el-table-column>

            <!-- <el-table-column v-for="action in table.actions" :key="action.signalName" :label="action" align="center">
                <template #default="{ row }">
                    <el-input v-model="row[action]" size="small" placeholder="" />
                </template>
            </el-table-column> -->
            <el-table-column v-for="action in table.actions" :key="action" :label="action" align="center">
                <template #default="{ row, $index }">
                    <span v-if="$index < 2">{{ row[action] }}</span>
                    <el-input v-else v-model="row[action]" size="small" placeholder="" />
                </template>
            </el-table-column>

        </el-table>

        <!-- 中间Logic行 -->
        <el-table ref="table2" :show-header="false" :data="tableMatrix" border stripe :style="{ marginTop: '-1px' }">
            <!-- Excel左侧三列 -->
            <el-table-column prop="condition" label="Condition" width="120" fixed></el-table-column>
            <el-table-column prop="signal" label="Signal Name" width="180" fixed=""></el-table-column>
            <el-table-column prop="description" label="Description" width="200">
                <template #default="{ row }">
                    <el-input v-model="row.description" size="small" placeholder="" />
                </template>
            </el-table-column>

            <!-- 动态 Action 列 -->
            <el-table-column v-for="action in table.actions" :key="action" :label="action" align="center">
                <!-- 其他行显示 X1/X2 可选 -->
                <template #default="{ row }">
                    <el-checkbox :key="`${row.condition}-${action}-${table.matrix[action][row.condition]}`"
                        :checked="!!table.matrix[action][row.condition]"
                        @change="onCellChange(row.condition, action, $event)">
                        {{ table.matrix[action][row.condition] }}
                    </el-checkbox>
                </template>
            </el-table-column>
        </el-table>

        <!-- ===== Logic 表格（单独一行） ===== -->
        <el-table ref="table3" :show-header="false" :data="tableLogic" border stripe :style="{ marginTop: '-1px' }"
            :span-method="arraySpanMethod" class="interlock-table">
            <el-table-column prop="condition" label="Condition" width="120" fixed></el-table-column>
            <el-table-column prop="signal" label="Signal Name" width="180" fixed></el-table-column>
            <el-table-column prop="description" label="Description" width="200"></el-table-column>

            <el-table-column v-for="action in table.actions" :key="action.signalName" :label="action" align="center">
                <template #default="{ row }">
                    <el-input v-model="row[action]" size="small" placeholder="" />
                </template>
            </el-table-column>
        </el-table>

        <div style="margin-top: 10px; text-align: right;">
            <el-button type="success" @click="saveTable">保存</el-button>
            <el-button @click="loadSavedTable">回显(加载)</el-button>
        </div>
    </div>
</template>

<script>
import { interlockTableInsert, interlockTableQuery } from "@/api/ioconfig"
export default {
    activated() {
        this.queryTables();  // 当组件被激活时触发
    },
    props: {
        diDoTables: { type: Array, default: () => [] },
        interlockTable: { type: Object, required: true },
    },
    data() {
        return {
            panelVisibleActions: true,
            panelVisibleLimits: true,
            cascaderProps: {
                multiple: true,
                emitPath: false,
                value: "value",
                label: "label",
                children: "children"
            },


            table: {
                actions: [],
                limits: [],
                matrix: {},
                actionSelect: {},
                actionDetail: {},
                limitDetail: {},
                selectedActionsTemp: [],
                selectedLimitsTemp: [],
            },
        };
    },
    mounted() {
        this.$nextTick(() => {
            this.syncScroll();
        });
    },
    computed: {
        cascadeOptions() {
            // 建立 signalName 到详细信息的映射
            this.signalNameMap = {};
            return this.diDoTables.map(table => ({
                label: table.name,
                value: table.name,
                children: table.groups.map(group => ({
                    label: group.title,
                    value: group.title,
                    children: group.rows.map(row => {
                        // 构建映射表
                        this.signalNameMap[row.signalName] = {
                            signalName: row.signalName,
                            signalDefinition: row.signalDefinition,
                        };
                        return {
                            label: row.signalDefinition,
                            value: row.signalName
                        }
                    })
                }))
            }));
        },
        tableTitle() {
            const row1 = { condition: "Limit\\Action", signal: "", description: "" };
            this.table.actions.forEach(action => {
                row1[action] = action;
            });

            const row2 = { condition: "", signal: "", description: "" };
            const row3 = { condition: "", signal: "", description: "" };
            this.table.actions.forEach(action => {
                Object.defineProperty(row2, action, {
                    enumerable: true,
                    configurable: true,
                    // get: () => this.table.actionDetail[action]?.signalDefinition || '',
                    get: () => this.signalNameMap[action].signalDefinition || '',//回显根据DI1_1最新名称自动更新
                    set: val => this.$set(this.table.actionDetail[action], 'signalDefinition', val)
                });

                Object.defineProperty(row3, action, {
                    enumerable: true,
                    configurable: true,
                    get: () => this.table.actionDetail[action]?.description || '',
                    set: val => this.$set(this.table.actionDetail[action], 'description', val)
                });
            });
            return [row1, row2, row3]
        },

        tableMatrix() {
            const matrix = this.table.limits.map(limit => {
                const row = {
                    condition: limit, // Condition 列
                    // signal: this.signalNameMap[limit].signalDefinition, // 实际可填信号名
                    // description: "", // 预留 Description 列
                };


                Object.defineProperty(row, 'signal', {
                    enumerable: true,
                    configurable: true,
                    // get: () => this.table.limitDetail[limit].signalDefinition || '',
                    get: () => this.signalNameMap[limit].signalDefinition || '',
                    set: val => this.$set(this.table.limitDetail[limit], 'signalDefinition', val)
                });

                Object.defineProperty(row, 'description', {
                    enumerable: true,
                    configurable: true,
                    get: () => this.table.limitDetail[limit].description || '',
                    set: val => this.$set(this.table.limitDetail[limit], 'description', val)
                });
                return row;
            });
            return matrix;
        },
        tableLogic() {
            const row1 = { condition: "Interlock名称", signal: "", description: "" };
            const row2 = { condition: "Logic", signal: "", description: "" };

            this.table.actions.forEach(action => {
                Object.defineProperty(row1, action, {
                    enumerable: true,
                    configurable: true,
                    get: () => this.table.actionDetail[action]?.name || '',
                    set: val => this.$set(this.table.actionDetail[action], 'name', val)
                });

                Object.defineProperty(row2, action, {
                    enumerable: true,
                    configurable: true,
                    get: () => this.table.actionDetail[action]?.logic || '',
                    set: val => this.$set(this.table.actionDetail[action], 'logic', val)
                });
            });

            return [row1, row2];
        }

    },
    methods: {
        syncScroll() {
            const tables = [
                this.$refs.table1?.$el.querySelector(".el-table__body-wrapper"),
                this.$refs.table2?.$el.querySelector(".el-table__body-wrapper"),
                this.$refs.table3?.$el.querySelector(".el-table__body-wrapper"),
            ].filter(Boolean);

            if (tables.length === 0) return;

            tables.forEach((wrapper) => {
                wrapper.addEventListener("scroll", (e) => {
                    const left = e.target.scrollLeft;
                    tables.forEach((other) => {
                        if (other !== e.target) other.scrollLeft = left;
                    });
                });
            });
        },
        queryTables() {
            // console.log("父组件触发互锁表查询")
            // console.log(this.interlockTable)
            // const params = {
            //     "machineId": this.interlockTable.machineId,
            //     "tabName": this.interlockTable.name
            // }
            // console.log("params", params)
            // interlockTableQuery(params).then(res => {
            //     console.log("interlockTableInsert:", res)
            // }).catch(err => {
            //     this.$message.error('互锁表保存失败' + err.message)
            // })

        },
        confirmActionSelect() {
            const selected = this.table.selectedActionsTemp;
            const old = [...this.table.actions];

            // 1️⃣ 添加新选中的 action
            selected.forEach(action => {
                if (!this.table.actions.includes(action)) {
                    this.table.actions.push(action);
                    this.$set(this.table.matrix, action, {});
                    this.table.limits.forEach(limit => {
                        this.$set(this.table.matrix[action], limit, '');
                    });
                    this.$set(this.table.actionDetail, action, {
                        name: '',
                        logic: '',
                        signalDefinition: this.signalNameMap[action].signalDefinition,
                        description: ''
                    });
                }
            });

            // 2️⃣ 删除取消勾选的 action（同步删除列）
            old.forEach(action => {
                if (!selected.includes(action)) {
                    // 从 actions 列表移除
                    const index = this.table.actions.indexOf(action);
                    if (index >= 0) this.table.actions.splice(index, 1);

                    // 删除矩阵对应列
                    this.$delete(this.table.matrix, action);

                    // 删除对应详情
                    this.$delete(this.table.actionDetail, action);
                    this.$delete(this.table.actionSelect, action);
                }
            });

            // ✅ 同步选中状态
            this.$nextTick(() => {
                this.table.selectedActionsTemp = [...this.table.actions];
            });

            this.panelVisibleActions = false;
        },

        // confirmActionSelect() {
        //     console.log(this.table.selectedActionsTemp, this.table)
        //     this.table.selectedActionsTemp.forEach(action => {
        //         if (!this.table.actions.includes(action)) {
        //             this.table.actions.push(action);
        //             this.$set(this.table.matrix, action, {})
        //             this.table.limits.forEach(limit => {
        //                 this.$set(this.table.matrix[action], limit, '')
        //             })

        //             this.$set(this.table.actionDetail, action, { 'name': '', 'logic': '', 'signalDefinition': this.signalNameMap[action].signalDefinition, 'description': '' })
        //         }
        //     });
        //     console.log(this.table.actionDetail)
        //     this.panelVisibleActions = false;
        // },

        confirmLimitSelect() {
            const selected = this.table.selectedLimitsTemp;
            const old = [...this.table.limits];

            // 1️⃣ 添加新选中的 limit
            selected.forEach(limit => {
                if (!this.table.limits.includes(limit)) {
                    this.table.limits.push(limit);
                    this.$set(this.table.limitDetail, limit, {
                        signalDefinition: this.signalNameMap[limit].signalDefinition,
                        description: ''
                    });
                    // 给每个 action 添加此 limit 单元格
                    this.table.actions.forEach(action => {
                        if (!this.table.matrix[action]) this.$set(this.table.matrix, action, {});
                        this.$set(this.table.matrix[action], limit, '');
                    });
                }
            });

            // 2️⃣ 删除取消勾选的 limit（同步删除行）
            old.forEach(limit => {
                if (!selected.includes(limit)) {
                    const index = this.table.limits.indexOf(limit);
                    if (index >= 0) this.table.limits.splice(index, 1);

                    // 删除每个 action 对应的 limit 单元格
                    this.table.actions.forEach(action => {
                        if (this.table.matrix[action]) this.$delete(this.table.matrix[action], limit);
                    });

                    // 删除 limit 详情
                    this.$delete(this.table.limitDetail, limit);
                }
            });

            this.panelVisibleLimits = false;
        },

        // confirmLimitSelect() {
        //     console.log("confirmLimit")
        //     console.log(this.table.selectedActionsTemp, this.table)
        //     this.table.selectedLimitsTemp.forEach(limit => {
        //         if (!this.table.limits.includes(limit)) {
        //             this.$set(this.table.limitDetail, limit, { 'signalDefinition': this.signalNameMap[limit].signalDefinition, 'description': '' })
        //             this.table.limits.push(limit);
        //             this.table.actions.forEach(action => {
        //                 if (!this.table.matrix[action]) this.table.matrix[action] = {};
        //                 // this.table.matrix[action][limit] = '';
        //                 this.$set(this.table.matrix[action], limit, '')
        //             })
        //         }
        //     });
        //     console.log("limitDetail", this.table.limitDetail)
        //     this.panelVisibleLimits = false;
        // },
        onCellChange(limit, action, checked) {
            console.log(limit, action, checked)
            if (!this.table.actionSelect[action]) this.table.actionSelect[action] = [];
            if (!this.table.matrix[action]) this.table.matrix[action] = {};
            const col = this.table.actionSelect[action];
            if (checked) {
                if (!col.includes(limit)) col.push(limit);
                const index = col.indexOf(limit) + 1;
                this.table.matrix[action][limit] = "X" + index

            } else {
                const idx = col.indexOf(limit);
                if (idx >= 0) col.splice(idx, 1);
                this.table.matrix[action][limit] = ""

            }
        },
        /*
        通过给table传入span-method方法可以实现合并行或列，方法的参数是一个对象，里面包含当前行row、当前列column、当前行号rowIndex、当前列号columnIndex四个属性。该函数可以返回一个包含两个元素的数组，第一个元素代表rowspan，第二个元素代表colspan。 也可以返回一个键名为rowspan和colspan的对象。
        */
        arraySpanMethod({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0) {
                if (columnIndex === 0) {
                    return [1, 3];
                } else if (columnIndex === 1 || columnIndex === 2) {
                    return [0, 0];
                }
            } else if (rowIndex === 1) {
                if (columnIndex === 0) {
                    return [1, 3];
                } else if (columnIndex === 1 || columnIndex === 2) {
                    return [0, 0];
                }
            }
        },

        tableTitleSpanMethod({ row, column, rowIndex, columnIndex }) {
            // 只处理前两行和前三列
            if (rowIndex < 3 && columnIndex < 3) {
                // 左上角单元格 (0,0) 是合并起点
                if (rowIndex === 0 && columnIndex === 0) {
                    return [3, 3]; // 合并 2 行 3 列
                } else {
                    return [0, 0]; // 被合并掉的单元格
                }
            }
        },

        saveTable() {
            this.interlockTable["data"] = this.table
            console.log("saveTable", this.interlockTable)
            interlockTableInsert(this.interlockTable).then(res => {
                console.log("interlockTableInsert:", res)
            }).catch(err => {
                this.$message.error('互锁表保存失败' + err.message)
            })


            // 保存到 localStorage 模拟持久化
            // localStorage.setItem("interlock_table", JSON.stringify(this.table));
            // console.log("保存矩阵数据：", this.table);
            // this.$message.success("Interlock 表保存成功");
        },
        loadSavedTable() {
            console.log("父组件触发互锁表查询")
            console.log(this.interlockTable)
            const params = {
                "machineId": this.interlockTable.machineId,
                "tabName": this.interlockTable.name
            }
            console.log("params", params)
            interlockTableQuery(params).then(res => {
                console.log("interlockTableInsert:", res)
                this.table = res;
            }).catch(err => {
                this.$message.error('互锁表保存失败' + err.message)
            })

            // const saved = localStorage.getItem("interlock_table");
            // if (saved) {
            //     this.table = JSON.parse(saved);
            //     console.log("loadSavedTable", this.table)
            //     this.$message.success("数据已成功加载");
            // } else {
            //     this.$message.warning("暂无保存的数据");
            // }
        },
    }
};
</script>

<style scoped>
.action-cascader-popover {
    overflow-x: auto;
    max-width: 520px;
}

.action-cascader-panel {
    display: inline-flex;
}

/* 让上下两个表格列宽对齐 */
.interlock-table ::v-deep(.el-table__header-wrapper table),
.interlock-table ::v-deep(.el-table__body-wrapper table) {
    table-layout: fixed !important;
    width: 100%;
}

/* 表格对齐风格更接近 Excel */
::v-deep(.el-table th),
::v-deep(.el-table td) {
    text-align: center;
    vertical-align: middle;
    padding: 6px 4px;
    font-size: 13px;
}
</style>
