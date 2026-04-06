import { Component, signal, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

interface HealthResponse {
  status: string;
  timestamp: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  readonly title = signal('Todo App');
  readonly healthStatus = signal<string>('checking...');
  readonly healthTimestamp = signal<string>('');
  readonly healthError = signal<string>('');

  ngOnInit(): void {
    this.http
      .get<HealthResponse>(`${environment.apiBaseUrl}/health`)
      .subscribe({
        next: (res) => {
          this.healthStatus.set(res.status);
          this.healthTimestamp.set(res.timestamp);
          this.healthError.set('');
        },
        error: () => {
          this.healthStatus.set('error');
          this.healthError.set(
            'Backend is not reachable. Is NestJS running on port 3000?',
          );
        },
      });
  }
}
