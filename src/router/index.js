import ManageAdmin from '@/components/ManageAdmin.vue'
import ManageArticles from '@/components/ManageArticles.vue'
import ManageComics from '@/components/ManageComics.vue'
import ManageCourses from '@/components/ManageCourses.vue'
import ManageInterciews from '@/components/ManageInterciews.vue'
import ManageMovement from '@/components/ManageMovement.vue'
import ManageMusics from '@/components/ManageMusics.vue'
import ManagePodcast from '@/components/ManagePodcast.vue'
import ManagePoem from '@/components/ManagePoem.vue'
import ManagePolicies from '@/components/ManagePolicies.vue'
import ManagePoster from '@/components/ManagePoster.vue'
import ManageStatement from '@/components/ManageStatement.vue'
import ManageStory from '@/components/ManageStory.vue'
import ManageSubSession from '@/components/ManageSubSession.vue'
import ManageVideo from '@/components/ManageVideo.vue'
import AdminArticleList from '@/pages/AdminArticleList.vue'
import AdminComicList from '@/pages/AdminComicList.vue'
import AdminCourseList from '@/pages/AdminCourseList.vue'
import Admindashboard from '@/pages/Admindashboard.vue'
import AdminInterviewList from '@/pages/AdminInterviewList.vue'
import AdminList from '@/pages/AdminList.vue'
import AdminMovementsList from '@/pages/AdminMovementsList.vue'
import AdminMusicList from '@/pages/AdminMusicList.vue'
import AdminPodcastList from '@/pages/AdminPodcastList.vue'
import AdminPoemsList from '@/pages/AdminPoemsList.vue'
import AdminPolicyList from '@/pages/AdminPolicyList.vue'
import AdminPostersList from '@/pages/AdminPostersList.vue'
import AdminStatementList from '@/pages/AdminStatementList.vue'
import AdminStoryList from '@/pages/AdminStoryList.vue'
import Login from '@/pages/Login.vue'
import { useUserStore } from '@/stores/userStore'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Login',
      component: Login,
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      meta: { requiresAuth: true },
      component: Admindashboard,
      children: [
        {
          path: '/AdminList',
          name: 'AdminList',
          component: AdminList,
          meta: { requiresAuth: true },
        },
        {
          path: '/ManageAdmin/:id?',
          name: 'ManageAdmin',
          component: ManageAdmin,
          meta: { requiresAuth: true },
        },
        {
          path: '/ArticleList',
          name: 'ArticleList',
          component: AdminArticleList,
          meta: { requiresAuth: true },
        },
        {
          path: '/manageArticle/:id?',
          name: 'ManageArticle',
          component: ManageArticles,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminPolicyList',
          name: 'AdminPolicyList',
          component: AdminPolicyList,
          meta: { requiresAuth: true },
        },
        {
          path: '/managePolicies/:id?',
          name: 'ManagePolicies',
          component: ManagePolicies,
          meta: { requiresAuth: true },
        },
        {
          path: '/manageVideo',
          name: 'ManageVideo',
          component: ManageVideo,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminCourseList',
          name: 'CourseList',
          component: AdminCourseList,
          meta: { requiresAuth: true },
        },
        {
          path: '/manageCourse/:id?',
          name: 'ManageCourse',
          component: ManageCourses,
          meta: { requiresAuth: true },
        },

        {
          path: '/subsession/:id',
          name: 'ManageSubSessions',
          component: ManageSubSession,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminStoryList',
          name: 'StoryList',
          component: AdminStoryList,
          meta: { requiresAuth: true },
        },

        {
          path: '/manageStory/:id?',
          name: 'ManageStory',
          component: ManageStory,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminMovementList',
          name: 'MovementList',
          component: AdminMovementsList,
          meta: { requiresAuth: true },
        },
        {
          path: '/manageMovements/:id?',
          name: 'ManageMovement',
          component: ManageMovement,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminPoemList',
          name: 'PoemList',
          component: AdminPoemsList,
          meta: { requiresAuth: true },
        },
        {
          path: '/managePoems/:id?',
          name: 'ManagePoems',
          component: ManagePoem,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminMusicList',
          name: 'MusicList',
          component: AdminMusicList,
          meta: { requiresAuth: true },
        },
        {
          path: '/manageMusic/:id?',
          name: 'ManageMusic',
          component: ManageMusics,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminComicsList',
          name: 'ComicList',
          component: AdminComicList,
          meta: { requiresAuth: true },
        },
        {
          path: '/manageComics/:id?',
          name: 'ManageComic',
          component: ManageComics,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminStatementList',
          name: 'StatementList',
          component: AdminStatementList,
          meta: { requiresAuth: true },
        },
        {
          path: '/manageStatement/:id?',
          name: 'ManageStatement',
          component: ManageStatement,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminInterviewsList',
          name: 'InterviewList',
          component: AdminInterviewList,
          meta: { requiresAuth: true },
        },
        {
          path: '/ManageInterview/:id?',
          name: 'ManageInterview',
          component: ManageInterciews,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminPodcastsList',
          name: 'PodcastsList',
          component: AdminPodcastList,
          meta: { requiresAuth: true },
        },
        {
          path: '/managePodcasts/:id?',
          name: 'ManagePodcast',
          component: ManagePodcast,
          meta: { requiresAuth: true },
        },
        {
          path: '/adminPosterList',
          name: 'PosterList',
          component: AdminPostersList,
          meta: { requiresAuth: true },
        },
        {
          path: '/managePoster/:id?',
          name: 'ManagePoster',
          component: ManagePoster,
          meta: { requiresAuth: true },
        },
      ],
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const isLoggedIn = userStore.token ?? null

  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router
