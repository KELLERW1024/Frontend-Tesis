import { Component } from '@angular/core';
import { PlanService } from '../../services/plan/plan.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-info',
  templateUrl: './dashboard-info.component.html',
  styleUrls: ['./dashboard-info.component.scss']
})
export class DashboardInfoComponent {

  plans: any = [];

  constructor(
      private planService: PlanService,
      private router: Router
    ) {
      this.obtenerPlanes();
     
    }

    obtenerPlanes(){
       this.planService.obtenerPlanes(  ).subscribe ({
        next: (resp: any) => {
        this.plans = resp.data;
        
        console.log(resp);
  
        },
        error: (err: any) => {
          console.error(err);
        },
        complete: () => {
          console.log('Completado');
        }
    
      })  
    }

    selectPlan(plan: any) {
      console.log(plan.id);

      // aquí navegas al plan
      this.router.navigate(['/exchange', plan.id]);
    }
}
