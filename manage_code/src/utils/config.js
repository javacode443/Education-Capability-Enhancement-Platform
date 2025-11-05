const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/cl92748163/client/index.html'
        }
    },
    getProjectName(){
        return {
            projectName: "基于SpringBoot的特殊儿童家长教育能力提升平台"
        } 
    }
}
export default config
