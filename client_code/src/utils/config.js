const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '课程信息',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'图文课程',
							url:'/index/tuwenkechengList'
						},
						{
							name:'视频课程',
							url:'/index/shipinkechengList'
						},
					]
				},
				{
					name: '考试管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'试卷列表',
							url:'/index/exampaperList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "基于SpringBoot的特殊儿童家长教育能力提升平台"
        } 
    }
}
export default config
