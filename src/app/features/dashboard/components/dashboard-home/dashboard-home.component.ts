import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth.service';
import { PageHeaderComponent } from '@shared/components/layout/page-header/page-header.component';
import { CardComponent } from '@shared/components/ui/card/card.component';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, CardComponent],
  template: `
    <div class="animate-fade-in">
      <!-- Page Header -->
      <app-page-header
        title="Dashboard"
        [subtitle]="'Welcome back, ' + (currentUser()?.username || 'User') + '! 👋'"
      ></app-page-header>

      <!-- Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Total Students -->
          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl opacity-20 group-hover:opacity-30 blur transition-opacity"></div>
            <div class="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-200/50 hover:shadow-glow transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-glow flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  🎓
                </div>
                <span class="text-xs font-medium text-success-600 bg-success-50 px-2 py-1 rounded-full">
                  +12%
                </span>
              </div>
              <p class="text-3xl font-bold text-dark-900 mb-1">1,247</p>
              <p class="text-sm text-dark-600 font-medium">Total Students</p>
              <div class="mt-3 pt-3 border-t border-dark-100">
                <p class="text-xs text-dark-500">
                  <span class="text-success-600 font-semibold">+42</span> this month
                </p>
              </div>
            </div>
          </div>

          <!-- Staff Members -->
          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-success-500 to-primary-500 rounded-2xl opacity-20 group-hover:opacity-30 blur transition-opacity"></div>
            <div class="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-200/50 hover:shadow-glow transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-success-500 to-primary-500 shadow-glow flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  👨‍🏫
                </div>
                <span class="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                  Stable
                </span>
              </div>
              <p class="text-3xl font-bold text-dark-900 mb-1">84</p>
              <p class="text-sm text-dark-600 font-medium">Staff Members</p>
              <div class="mt-3 pt-3 border-t border-dark-100">
                <p class="text-xs text-dark-500">
                  <span class="text-dark-600 font-semibold">3</span> on leave
                </p>
              </div>
            </div>
          </div>

          <!-- Revenue -->
          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-warning-500 to-error-500 rounded-2xl opacity-20 group-hover:opacity-30 blur transition-opacity"></div>
            <div class="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-200/50 hover:shadow-glow transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-warning-500 to-error-500 shadow-glow flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  💰
                </div>
                <span class="text-xs font-medium text-success-600 bg-success-50 px-2 py-1 rounded-full">
                  +8.2%
                </span>
              </div>
              <p class="text-3xl font-bold text-dark-900 mb-1">$24.5K</p>
              <p class="text-sm text-dark-600 font-medium">Monthly Revenue</p>
              <div class="mt-3 pt-3 border-t border-dark-100">
                <p class="text-xs text-dark-500">
                  <span class="text-success-600 font-semibold">$2K</span> increase
                </p>
              </div>
            </div>
          </div>

          <!-- Attendance -->
          <div class="group relative">
            <div class="absolute -inset-0.5 bg-gradient-to-r from-accent-500 to-primary-500 rounded-2xl opacity-20 group-hover:opacity-30 blur transition-opacity"></div>
            <div class="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-200/50 hover:shadow-glow transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 shadow-glow flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  📊
                </div>
                <span class="text-xs font-medium text-success-600 bg-success-50 px-2 py-1 rounded-full">
                  Excellent
                </span>
              </div>
              <p class="text-3xl font-bold text-dark-900 mb-1">96.8%</p>
              <p class="text-sm text-dark-600 font-medium">Attendance Rate</p>
              <div class="mt-3 pt-3 border-t border-dark-100">
                <p class="text-xs text-dark-500">
                  <span class="text-success-600 font-semibold">+2.3%</span> vs last month
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Welcome Card -->
        <div class="relative group">
          <div class="absolute -inset-0.5 bg-gradient-to-r from-primary-600 via-accent-600 to-primary-600 rounded-3xl opacity-20 group-hover:opacity-30 blur-lg transition-opacity"></div>
          <div class="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-dark-200/50 overflow-hidden">
            <!-- Background Pattern -->
            <div class="absolute inset-0 bg-gradient-mesh opacity-5"></div>
            
            <div class="relative text-center max-w-3xl mx-auto">
              <div class="inline-flex items-center justify-center w-20 h-20 mb-6 relative">
                <div class="absolute inset-0 bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl blur-xl opacity-60 animate-glow"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl shadow-glow flex items-center justify-center text-4xl">
                  🎉
                </div>
              </div>
              
              <h2 class="text-3xl sm:text-4xl font-bold mb-4">
                <span class="bg-gradient-to-r from-primary-600 via-accent-600 to-primary-600 bg-clip-text text-transparent">
                  Welcome to Ubuntu-Edu!
                </span>
              </h2>
              
              <p class="text-dark-600 text-lg mb-8 leading-relaxed">
                Your enterprise-grade school management system is ready. Explore powerful features 
                to manage students, staff, finances, and more—all from one unified platform.
              </p>
              
              <div class="flex flex-wrap items-center justify-center gap-4">
                <button class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-xl shadow-glow hover:shadow-glow-accent transform hover:-translate-y-0.5 transition-all duration-200">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                  </svg>
                  Quick Start Guide
                </button>
                
                <button class="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-dark-200 text-dark-700 font-semibold rounded-xl hover:border-primary-400 hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Watch Tutorial
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-200/50 hover:shadow-glow transition-all duration-300 cursor-pointer group">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-xl bg-primary-100 group-hover:bg-gradient-to-br group-hover:from-primary-600 group-hover:to-accent-600 flex items-center justify-center text-2xl group-hover:text-white transition-all">
                👨‍🎓
              </div>
              <h3 class="font-semibold text-dark-900">Students</h3>
            </div>
            <p class="text-sm text-dark-600 mb-4">Manage student records, admissions, and profiles</p>
            <a href="#" class="text-sm font-medium text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
              View all students
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-200/50 hover:shadow-glow transition-all duration-300 cursor-pointer group">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-xl bg-success-100 group-hover:bg-gradient-to-br group-hover:from-success-600 group-hover:to-primary-600 flex items-center justify-center text-2xl group-hover:text-white transition-all">
                💳
              </div>
              <h3 class="font-semibold text-dark-900">Finance</h3>
            </div>
            <p class="text-sm text-dark-600 mb-4">Track payments, invoices, and financial reports</p>
            <a href="#" class="text-sm font-medium text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
              View finances
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-200/50 hover:shadow-glow transition-all duration-300 cursor-pointer group">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 rounded-xl bg-warning-100 group-hover:bg-gradient-to-br group-hover:from-warning-600 group-hover:to-error-600 flex items-center justify-center text-2xl group-hover:text-white transition-all">
                📚
              </div>
              <h3 class="font-semibold text-dark-900">Academics</h3>
            </div>
            <p class="text-sm text-dark-600 mb-4">Manage classes, grades, and academic records</p>
            <a href="#" class="text-sm font-medium text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
              View academics
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardHomeComponent {
  private authService = inject(AuthService);
  currentUser = this.authService.currentUser;
}