const menuItems = [
    {
        label: "Navigation", type: "HEADER", //  HEADER , HASHMENU, ITEM(default)
    },
    { id: "dashboard", label: "Dashboard", link: "/dashboard", dataPage: "dashboard", icon: "ph-duotone ph-gauge" },
    { id: "scanner",label: "Scanner", link: "/scanner", dataPage: "scanner", icon: "ph-duotone ph-barcode" },
];

export { menuItems };