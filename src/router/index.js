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
        name: 'solt',
        component: Axios,
        // props: true
    },
    {
        path: '/count',
        name: 'count',
        component: Count,
        // props: true
    },
    {
        path: '/person',
        name: 'person',
        component: Person,
        // props: true
    },
    {
        path: '/banner',
        name: 'banner',
        component: Banner,
        // props: true
        children: [
            {   
                path: 'banner2/:id/:name',   
                name: 'banner2',
                component: Banner2,
                props(route){
                    return route.params;
                },
            },
        ]
    }
    // 可以继续添加其他路由
];

export default new VueRouter({
    // mode: 'history',
    routes
});
