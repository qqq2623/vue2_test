<template>
        <div class="card">
            <div class="card-header">{{data.name}}</div>
            <div class="card-body">
                <slot></slot>
                <slot name="center" :game="game"></slot>
                <slot name="footer"></slot>
            </div>
        </div>
</template>

<script>
export default {
    name: 'Solt',
    data(){
        return {
            game : ['作用域','作用域2','作用域3'],
        };
    },
    props:['data'],
}
</script>

<style scoped>
        .card {
            width: 150px;
            background: #e3f2fd;
            border-radius: 0;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }

        .card-header {
            background: #ff9800;
            color: white;
            padding: 12px;
            text-align: center;
            font-weight: bold;
            font-size: 16px;
            letter-spacing: 2px;
        }

        .card-body {
            padding: 20px;
            background: #bbdefb;
            min-height: 150px;
        }

        /* 第一种：圆点列表 */
        .list-bullet {
            list-style-type: disc;
            padding-left: 20px;
            color: #333;
        }

        .list-bullet li {
            margin-bottom: 8px;
            font-size: 14px;
            line-height: 1.5;
            color: #d32f2f;
        }
</style>