import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./shared/component/home/home.component";
import { AboutComponent } from "./shared/component/about/about.component";
import { TodosComponent } from "./shared/component/todos/todos.component";
import { AsyncComponent } from "./shared/component/async/async.component";
import { NgModule } from "@angular/core";

const routes : Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'about',
        component: AboutComponent
    },
    {
        path: 'todos',
        component: TodosComponent
    },
    {
        path: 'async',
        component: AsyncComponent
    }
]

@NgModule({
    imports: [RouterModule.forRoot(routes)]
})

export class AppRoutingModule {

}