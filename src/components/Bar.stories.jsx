import Bar from "./Bar"

export default {
    title: 'Components/Bar',
    component: Bar,
    argTypes:{
        BarColor: {control: 'color'},
    },
};

export const Default = {
    args: {
        BarHeight: '50px',
        BarColor: '#ec755d',
        BarDay: 'mon',
    },
};

export const ActiveDay = {
    args: {
        BarHeight: '70px',
        BarColor: '#76b5bc',
        BarDay: 'wed'
    },
};
