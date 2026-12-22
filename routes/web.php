
<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Home Page
Route::get('/', fn () => Inertia::render('Home'))->name('home');

// Website Pages
Route::get('/about', fn () => Inertia::render('About'))->name('about');

Route::get('/courses', fn () => Inertia::render('Courses'))->name('courses');

Route::get('/course-details', fn () => Inertia::render('CourseDetails'))->name('course.details');

Route::get('/blog', fn () => Inertia::render('BlogHome'))->name('blog');

Route::get('/blog-single', fn () => Inertia::render('BlogSingle'))->name('blog.single');

Route::get('/contact', fn () => Inertia::render('Contacts'))->name('contact');

// Dashboard
Route::get('/dashboard', fn () => Inertia::render('Dashboard'))
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

// Profile
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');

    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');

    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
