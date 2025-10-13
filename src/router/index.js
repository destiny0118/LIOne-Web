import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

/* Layout */
import Layout from '@/layout'

/**
 * Note: sub-menu only appear when route children.length >= 1
 * Detail see: https://panjiachen.github.io/vue-element-admin-site/guide/essentials/router-and-nav.html
 *
 * hidden: true                   if set true, item will not show in the sidebar(default is false)
 * alwaysShow: true               if set true, will always show the root menu
 *                                if not set alwaysShow, when item has more than one children route,
 *                                it will becomes nested mode, otherwise not show the root menu
 * redirect: noRedirect           if set noRedirect will no redirect in the breadcrumb
 * name:'router-name'             the name is used by <keep-alive> (must set!!!)
 * meta : {
    roles: ['admin','editor']    control the page roles (you can set multiple roles)
    title: 'title'               the name show in sidebar and breadcrumb (recommend set)
    icon: 'svg-name'/'el-icon-x' the icon show in the sidebar
    breadcrumb: false            if set false, the item will hidden in breadcrumb(default is true)
    activeMenu: '/example/list'  if set path, the sidebar will highlight the path you set
  }
 */

/**
 * constantRoutes
 * a base page that does not have permission requirements
 * all roles can be accessed
 */
export const constantRoutes = [
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true
  },

  {
    path: '/404',
    component: () => import('@/views/404'),
    hidden: true
  },


  // 🧩 软件工程部
  // { path: '/pcn', name: 'PCN', component: () => import('@/views/software/PCN.vue'), meta: { title: '在线 PCN' } },
  // { path: '/software-test', name: 'SoftwareTest', component: () => import('@/views/software/SoftwareTest.vue'), meta: { title: '软件提测' } },
  // { path: '/log-analysis', name: 'LogAnalysis', component: () => import('@/views/software/LogAnalysis.vue'), meta: { title: '运行日志分析' } },
  // { path: '/scheduler-visual', name: 'SchedulerVisual', component: () => import('@/views/software/SchedulerVisual.vue'), meta: { title: '调度可视化' } },
  { path: '/version-compare', name: 'VersionCompare', component: () => import('@/views/software/VersionCompare.vue'), meta: { title: '版本对比' } },
  // { path: '/alarm-center', name: 'AlarmCenter', component: () => import('@/views/software/AlarmCenter.vue'), meta: { title: '异常报警中心' } },

  // // ⚡ 电气工程部
  // { path: '/io-config', name: 'IOConfig', component: () => import('@/views/electrical/IOConfig.vue'), meta: { title: 'IO电位配置' } },
  // { path: '/valve-group', name: 'ValveGroup', component: () => import('@/views/electrical/ValveGroup.vue'), meta: { title: '阀岛管理' } },
  // { path: '/plc-monitor', name: 'PLCMonitor', component: () => import('@/views/electrical/PLCMonitor.vue'), meta: { title: 'PLC 在线监测' } },
  // { path: '/wiring-check', name: 'WiringCheck', component: () => import('@/views/electrical/WiringCheck.vue'), meta: { title: '电气布线校验' } },
  // { path: '/signal-simulator', name: 'SignalSimulator', component: () => import('@/views/electrical/SignalSimulator.vue'), meta: { title: '信号模拟器' } },

  // // ⚙️ 机械工程部
  // { path: '/machine-viewer', name: 'MachineViewer', component: () => import('@/views/mechanical/MachineViewer.vue'), meta: { title: '机台模型查看' } },
  // { path: '/interference-check', name: 'InterferenceCheck', component: () => import('@/views/mechanical/InterferenceCheck.vue'), meta: { title: '运动干涉检测' } },
  // { path: '/bom-compare', name: 'BOMCompare', component: () => import('@/views/mechanical/BOMCompare.vue'), meta: { title: 'BOM 差异比对' } },
  // { path: '/cad-files', name: 'CADFiles', component: () => import('@/views/mechanical/CADFiles.vue'), meta: { title: 'CAD 文件管理' } },
  // { path: '/machine-management', name: 'MachineManagement', component: () => import('@/views/mechanical/MachineManagement.vue'), meta: { title: '机台管理' } },

  // // 🧪 工艺与测试部
  // { path: '/recipe', name: 'Recipe', component: () => import('@/views/process/Recipe.vue'), meta: { title: 'Recipe 配方管理' } },
  // { path: '/test-tasks', name: 'TestTasks', component: () => import('@/views/process/TestTasks.vue'), meta: { title: '测试工单管理' } },
  // { path: '/data-analysis', name: 'DataAnalysis', component: () => import('@/views/process/DataAnalysis.vue'), meta: { title: '数据采集与分析' } },

  // // 📦 项目与集成部
  // { path: '/requirement-pool', name: 'RequirementPool', component: () => import('@/views/project/RequirementPool.vue'), meta: { title: '需求池管理' } },
  // { path: '/integration-board', name: 'IntegrationBoard', component: () => import('@/views/project/IntegrationBoard.vue'), meta: { title: '集成状态看板' } },
  // { path: '/risk-tracking', name: 'RiskTracking', component: () => import('@/views/project/RiskTracking.vue'), meta: { title: '风险与问题跟踪' } },

  // // 🧰 现场服务部
  // { path: '/fault-tracking', name: 'FaultTracking', component: () => import('@/views/service/FaultTracking.vue'), meta: { title: '故障追踪系统' } },
  // { path: '/spare-parts', name: 'SpareParts', component: () => import('@/views/service/SpareParts.vue'), meta: { title: '备件库存管理' } },
  // { path: '/customer-service', name: 'CustomerService', component: () => import('@/views/service/CustomerService.vue'), meta: { title: '客户服务记录' } },

  // // 📁 通用功能
  // { path: '/meeting-minutes', name: 'MeetingMinutes', component: () => import('@/views/common/MeetingMinutes.vue'), meta: { title: '会议纪要' } },
  // { path: '/knowledge-base', name: 'KnowledgeBase', component: () => import('@/views/common/KnowledgeBase.vue'), meta: { title: '知识库' } },
  // { path: '/task-wall', name: 'TaskWall', component: () => import('@/views/common/TaskWall.vue'), meta: { title: '任务墙' } },
  // { path: '/approval', name: 'Approval', component: () => import('@/views/common/Approval.vue'), meta: { title: '审批流程' } },



  {
    path: '/jenkins',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Jenkins',
        component: () => import('@/views/jenkins/index.vue'), // 你的 Jenkins 页面
        meta: { title: 'Jenkins 构建', icon: 'el-icon-s-operation' }
      }
    ]
  },

  {
    path: '/toolbox',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'ToolBox',
        component: () => import('@/views/toolbox/index.vue'), // 你的 Jenkins 页面
        meta: { title: '工具箱', icon: 'el-icon-s-grid' }
      }
    ]
  },

  {
    path: '/gantt',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Gantt',
        component: () => import('@/views/gantt/index.vue'), // 你的 Jenkins 页面
        meta: { title: '甘特图', icon: 'el-icon-s-operation' }
      }
    ]
  },

  {
    path: '/ioconfig',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'IOConfig',
        component: () => import('@/views/IOConfig/index.vue'), // 你的 Jenkins 页面
        meta: { title: 'IO点位配置', icon: 'el-icon-s-operation' }
      }
    ]
  },

  {
    path: '/limitConfig',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'limitConfig',
        component: () => import('@/views/limitConfig/index.vue'), // 你的 Jenkins 页面
        meta: { title: '互锁点位配置', icon: 'el-icon-s-operation' }
      }
    ]
  },

  {
    path: '/gitlab',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Gitlab同步',
        component: () => import('@/views/gitlab/index.vue'), // 你的 Jenkins 页面
        meta: { title: '代码同步', icon: 'el-icon-s-operation' }
      }
    ]
  },
  {
    path: '/requirements',
    component: Layout,
    children: [
      {
        path: 'index',
        name: '需求管理',
        component: () => import('@/views/requirements/index.vue'), // 你的 Jenkins 页面
        meta: { title: '需求管理', icon: 'el-icon-s-operation' }
      }
    ]
  },

  {
    path: '/personal-workstation',
    component: Layout,
    children: [
      {
        path: 'index',
        name: '个人工作台',
        component: () => import('@/views/PersonalWorkstation/index.vue'), // 你的 Jenkins 页面
        meta: { title: '个人工作台', icon: 'el-icon-s-operation' }
      }
    ]
  },


  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [{
      path: 'dashboard',
      name: 'Dashboard',
      component: () => import('@/views/dashboard/index'),
      meta: { title: 'Dashboard', icon: 'dashboard' }
    }]
  },

  {
    path: '/example',
    component: Layout,
    redirect: '/example/table',
    name: 'Example',
    meta: { title: 'Example', icon: 'el-icon-s-help' },
    children: [
      {
        path: 'table',
        name: 'Table',
        component: () => import('@/views/table/index'),
        meta: { title: 'Table', icon: 'table' }
      },
      {
        path: 'tree',
        name: 'Tree',
        component: () => import('@/views/tree/index'),
        meta: { title: 'Tree', icon: 'tree' }
      }
    ]
  },

  {
    path: '/form',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Form',
        component: () => import('@/views/form/index'),
        meta: { title: 'Form', icon: 'form' }
      }
    ]
  },

  {
    path: '/nested',
    component: Layout,
    redirect: '/nested/menu1',
    name: 'Nested',
    meta: {
      title: 'Nested',
      icon: 'nested'
    },
    children: [
      {
        path: 'menu1',
        component: () => import('@/views/nested/menu1/index'), // Parent router-view
        name: 'Menu1',
        meta: { title: 'Menu1' },
        children: [
          {
            path: 'menu1-1',
            component: () => import('@/views/nested/menu1/menu1-1'),
            name: 'Menu1-1',
            meta: { title: 'Menu1-1' }
          },
          {
            path: 'menu1-2',
            component: () => import('@/views/nested/menu1/menu1-2'),
            name: 'Menu1-2',
            meta: { title: 'Menu1-2' },
            children: [
              {
                path: 'menu1-2-1',
                component: () => import('@/views/nested/menu1/menu1-2/menu1-2-1'),
                name: 'Menu1-2-1',
                meta: { title: 'Menu1-2-1' }
              },
              {
                path: 'menu1-2-2',
                component: () => import('@/views/nested/menu1/menu1-2/menu1-2-2'),
                name: 'Menu1-2-2',
                meta: { title: 'Menu1-2-2' }
              }
            ]
          },
          {
            path: 'menu1-3',
            component: () => import('@/views/nested/menu1/menu1-3'),
            name: 'Menu1-3',
            meta: { title: 'Menu1-3' }
          }
        ]
      },
      {
        path: 'menu2',
        component: () => import('@/views/nested/menu2/index'),
        name: 'Menu2',
        meta: { title: 'menu2' }
      }
    ]
  },

  {
    path: 'external-link',
    component: Layout,
    children: [
      {
        path: 'https://panjiachen.github.io/vue-element-admin-site/#/',
        meta: { title: 'External Link', icon: 'link' }
      }
    ]
  },

  // 🧩 软件工程部
  // {
  //   path: '/pcn',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'PCN',
  //       component: () => import('@/views/software/PCN.vue'),
  //       meta: { title: '在线 PCN', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/software-test',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'SoftwareTest',
  //       component: () => import('@/views/software/SoftwareTest.vue'),
  //       meta: { title: '软件提测', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/log-analysis',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'LogAnalysis',
  //       component: () => import('@/views/software/LogAnalysis.vue'),
  //       meta: { title: '运行日志分析', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/scheduler-visual',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'SchedulerVisual',
  //       component: () => import('@/views/software/SchedulerVisual.vue'),
  //       meta: { title: '调度可视化', hidden: true }
  //     }
  //   ]
  // },

  {
    path: '/version-compare',
    component: Layout,
    hidden: true,
    children: [
      {
        path: 'index',
        name: 'VersionCompare',
        component: () => import('@/views/software/VersionCompare.vue'),
        meta: { title: '版本对比', hidden: true }
      }
    ]
  },
  // {
  //   path: '/alarm-center',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'AlarmCenter',
  //       component: () => import('@/views/software/AlarmCenter.vue'),
  //       meta: { title: '异常报警中心', hidden: true }
  //     }
  //   ]
  // },

  // // ⚡ 电气工程部
  // {
  //   path: '/io-config',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'IOConfig',
  //       component: () => import('@/views/electrical/IOConfig.vue'),
  //       meta: { title: 'IO电位配置', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/valve-group',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'ValveGroup',
  //       component: () => import('@/views/electrical/ValveGroup.vue'),
  //       meta: { title: '阀岛管理', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/plc-monitor',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'PLCMonitor',
  //       component: () => import('@/views/electrical/PLCMonitor.vue'),
  //       meta: { title: 'PLC 在线监测', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/wiring-check',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'WiringCheck',
  //       component: () => import('@/views/electrical/WiringCheck.vue'),
  //       meta: { title: '电气布线校验', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/signal-simulator',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'SignalSimulator',
  //       component: () => import('@/views/electrical/SignalSimulator.vue'),
  //       meta: { title: '信号模拟器', hidden: true }
  //     }
  //   ]
  // },

  // // ⚙️ 机械工程部
  // {
  //   path: '/machine-viewer',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'MachineViewer',
  //       component: () => import('@/views/mechanical/MachineViewer.vue'),
  //       meta: { title: '机台模型查看', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/interference-check',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'InterferenceCheck',
  //       component: () => import('@/views/mechanical/InterferenceCheck.vue'),
  //       meta: { title: '运动干涉检测', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/bom-compare',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'BOMCompare',
  //       component: () => import('@/views/mechanical/BOMCompare.vue'),
  //       meta: { title: 'BOM 差异比对', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/cad-files',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'CADFiles',
  //       component: () => import('@/views/mechanical/CADFiles.vue'),
  //       meta: { title: 'CAD 文件管理', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/machine-management',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'MachineManagement',
  //       component: () => import('@/views/mechanical/MachineManagement.vue'),
  //       meta: { title: '机台管理', hidden: true }
  //     }
  //   ]
  // },

  // // 🧪 工艺与测试部
  // {
  //   path: '/recipe',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'Recipe',
  //       component: () => import('@/views/process/Recipe.vue'),
  //       meta: { title: 'Recipe 配方管理', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/test-tasks',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'TestTasks',
  //       component: () => import('@/views/process/TestTasks.vue'),
  //       meta: { title: '测试工单管理', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/data-analysis',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'DataAnalysis',
  //       component: () => import('@/views/process/DataAnalysis.vue'),
  //       meta: { title: '数据采集与分析', hidden: true }
  //     }
  //   ]
  // },

  // // 📦 项目与集成部
  // {
  //   path: '/requirement-pool',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'RequirementPool',
  //       component: () => import('@/views/project/RequirementPool.vue'),
  //       meta: { title: '需求池管理', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/integration-board',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'IntegrationBoard',
  //       component: () => import('@/views/project/IntegrationBoard.vue'),
  //       meta: { title: '集成状态看板', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/risk-tracking',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'RiskTracking',
  //       component: () => import('@/views/project/RiskTracking.vue'),
  //       meta: { title: '风险与问题跟踪', hidden: true }
  //     }
  //   ]
  // },

  // // 🧰 现场服务部
  // {
  //   path: '/fault-tracking',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'FaultTracking',
  //       component: () => import('@/views/service/FaultTracking.vue'),
  //       meta: { title: '故障追踪系统', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/spare-parts',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'SpareParts',
  //       component: () => import('@/views/service/SpareParts.vue'),
  //       meta: { title: '备件库存管理', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/customer-service',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'CustomerService',
  //       component: () => import('@/views/service/CustomerService.vue'),
  //       meta: { title: '客户服务记录', hidden: true }
  //     }
  //   ]
  // },

  // // 📁 通用功能
  // {
  //   path: '/meeting-minutes',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'MeetingMinutes',
  //       component: () => import('@/views/common/MeetingMinutes.vue'),
  //       meta: { title: '会议纪要', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/knowledge-base',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'KnowledgeBase',
  //       component: () => import('@/views/common/KnowledgeBase.vue'),
  //       meta: { title: '知识库', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/task-wall',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'TaskWall',
  //       component: () => import('@/views/common/TaskWall.vue'),
  //       meta: { title: '任务墙', hidden: true }
  //     }
  //   ]
  // },
  // {
  //   path: '/approval',
  //   component: Layout,
  //   children: [
  //     {
  //       path: '',
  //       name: 'Approval',
  //       component: () => import('@/views/common/Approval.vue'),
  //       meta: { title: '审批流程', hidden: true }
  //     }
  //   ]
  // },


  // 404 page must be placed at the end !!!
  { path: '*', redirect: '/404', hidden: true }
]

const createRouter = () => new Router({
  // mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
