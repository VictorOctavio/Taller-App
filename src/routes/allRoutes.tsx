import Index from "../app/page";

import Dashboard from "../app/(private)/dashboard/page";

const routes = [


    { path: "/forms/editor-document", component: <EditorDocument /> },

    { path: "/dashboard", component: <Dashboard /> },
];

const nonAuthRoutes = [

    { path: "/", component: <Index /> },


]

export {
    routes,
    nonAuthRoutes
}
