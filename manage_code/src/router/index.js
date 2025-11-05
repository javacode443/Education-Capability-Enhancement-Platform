	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import discusstuwenkecheng from '@/views/discusstuwenkecheng/list'
	import tuwenkecheng from '@/views/tuwenkecheng/list'
	import examquestion from '@/views/exam/examquestion/list'
	import yonghu from '@/views/yonghu/list'
	import exampaper from '@/views/exampaper/list'
	import storeup from '@/views/storeup/list'
	import config from '@/views/config/list'
	import kechengleixing from '@/views/kechengleixing/list'
	import discussshipinkecheng from '@/views/discussshipinkecheng/list'
	import shipinkecheng from '@/views/shipinkecheng/list'
	import users from '@/views/users/list'
	import exampaperlist from '@/views/exam/exampaperlist/list'
	import examination from '@/views/exam/exampaperlist/examination'
	import examrecord from '@/views/exam/examrecord/list'
	import examfailrecord from '@/views/exam/examfailrecord/list'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/discusstuwenkecheng',
			name: '图文课程评论',
			component: discusstuwenkecheng
		}
		,{
			path: '/tuwenkecheng',
			name: '图文课程',
			component: tuwenkecheng
		}
		,{
			path: '/examquestion',
			name: '试题管理',
			component: examquestion
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/exampaper',
			name: '试卷管理',
			component: exampaper
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/kechengleixing',
			name: '课程类型',
			component: kechengleixing
		}
		,{
			path: '/discussshipinkecheng',
			name: '视频课程评论',
			component: discussshipinkecheng
		}
		,{
			path: '/shipinkecheng',
			name: '视频课程',
			component: shipinkecheng
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		, {
			path: '/exampaperlist',
			name: '考试列表',
			component: exampaperlist
		}, {
			path: '/examrecord',
			name: '考试记录',
			component: examrecord
		}, {
			path: '/examfailrecord',
			name: '错题本',
			component: examfailrecord
		}
		]
	},
	{
		path: '/examination',
		name: '考试',
		component: examination
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
