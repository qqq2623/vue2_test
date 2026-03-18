import Vue from 'vue';
import VueRouter from 'vue-router';

import Axios from '../components/Axios';
import Count from '../components/Count';
import Person from '../components/Person';
import Banner from '../page/Banner';
import Banner2 from '../page/Banner2';

// 引入组件

Vue.use(VueRouter);

const routes = [
    {
        path: '/axios',
        // name: 'Solt',
        component: Axios,
        // props: true
    },
    {
        path: '/count',
        // name: 'Count',
        component: Count,
        // props: true
    },
    {
        path: '/person',
        // name: 'Person',
        component: Person,
        // props: true
    },
    {
        path: '/banner',
        // name: 'Banner',
        component: Banner,
        // props: true
        children: [
            {   
                path: 'banner2',
                component: Banner2,
            },
        ]
    }
    // 可以继续添加其他路由
];

export default new VueRouter({
    // mode: 'history',
    routes
});
