import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'invest',
        // canActivate: [] // Add route guards for authentication
        loadChildren: () => import('./components/invest-dashboard/invest-dashboard-module')
            .then(m => m.InvestDashboardModule)
    },
    {
        path: 'discover',
        // canActivate: [] // Add route guards for authentication
        loadChildren: () => import('./components/discover/discover-module')
            .then(m => m.DiscoverModule)
    }
];
