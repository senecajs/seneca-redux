import React from 'react';
type SenecaReduxFullOptions = {
    name: string;
    debug: boolean;
    log: {
        err: boolean;
        msg: boolean;
    };
    state: any;
    store: any;
    slot: Record<string, any>;
};
type SenecaReduxOptions = Partial<SenecaReduxFullOptions>;
type SenecaReduxExports = {
    slice: {
        name: string;
        reducer: (state: any, action: any) => any;
        actions: Record<string, (payload: any) => {
            type: string;
            payload: any;
        }>;
        getInitialState: () => any;
    };
    store: {
        dispatch: (action: any) => any;
        getState: () => any;
        subscribe: (listener: () => void) => () => void;
        replaceReducer: (reducer: any) => void;
    };
    slotSelectors: (path?: string) => {
        space: string[];
        slot: string;
        selectItem: (state: any) => any;
        selectList: (state: any) => any[];
        selectMeta: (state: any, kind: 'item' | 'list') => any;
    };
    errlog: any[];
    msglog: any[];
    entityPrepare: (state: any, path: string) => void;
};
declare function Redux(this: any, options: any): {
    name: string;
    exports: SenecaReduxExports;
};
declare namespace Redux {
    var defaults: ({ valid }: any) => SenecaReduxFullOptions;
    var SenecaProvider: (spec: any) => React.FunctionComponentElement<React.ProviderProps<any>>;
    var useSeneca: () => any;
}
declare const SenecaProvider: (spec: any) => React.FunctionComponentElement<React.ProviderProps<any>>;
declare const useSeneca: () => any;
export type { SenecaReduxOptions, SenecaReduxExports, };
export { SenecaProvider, useSeneca, Redux, };
export default Redux;
