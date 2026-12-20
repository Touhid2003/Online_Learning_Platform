<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Home'))->name('home');
Route::get('/about', fn () => Inertia::render('About'))->name('about');
Route::get('/courses', fn () => Inertia::render('Courses'))->name('courses');
Route::get('/course-details', fn () => Inertia::render('CourseDetails'))->name('course.details');
Route::get('/blog', fn () => Inertia::render('BlogHome'))->name('blog');
Route::get('/blog-single', fn () => Inertia::render('BlogSingle'))->name('blog.single');
Route::get('/contact', fn () => Inertia::render('Contacts'))->name('contact');
