// Single source of truth for the section: the router mounts these, the tab bar lists them
export const namesOfTheLandRoutes = [
  { path: '', name: 'namesOfTheLandMap', component: () => import('./NamesMapView.vue'), meta: { label: 'Map' } },
  { path: 'list', name: 'namesOfTheLandList', component: () => import('./NamesListView.vue'), meta: { label: 'List' } },
  { path: 'query', name: 'namesOfTheLandQuery', component: () => import('./NamesQueryView.vue'), meta: { label: 'Query' } },
  { path: 'about', name: 'namesOfTheLandAbout', component: () => import('./NamesAboutView.vue'), meta: { label: 'About' } },
]
