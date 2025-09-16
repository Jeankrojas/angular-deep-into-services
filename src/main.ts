import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { importProvidersFrom, isDevMode } from '@angular/core';
import { NgxsModule } from '@ngxs/store';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { provideAnimations } from '@angular/platform-browser/animations';
import { TaskState } from './app/store/task.state';

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimations(),
    importProvidersFrom(
      NgxsModule.forRoot([TaskState], {
        developmentMode: isDevMode(),
      }),
      NgxsReduxDevtoolsPluginModule.forRoot()
    ),
  ],
}).catch((err) => console.error(err));
