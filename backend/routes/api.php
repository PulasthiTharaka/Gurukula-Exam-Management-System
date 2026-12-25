<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CodeController;
use App\Http\Controllers\PapersController;
use App\Http\Controllers\MarksController;
use App\Http\Controllers\AnswerpdfController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('addEnroll',[CodeController::class,'addEnroll']);
Route::post('enrollExam',[CodeController::class,'enrollExam']);
Route::get('getEnroll',[CodeController::class,'getEnroll']);
Route::get('getEnrolls/{id}',[CodeController::class,'getEnrolls']);
Route::put('updateEnroll/{id}',[CodeController::class,'updateEnroll']);
Route::delete('deleteEnroll/{id}',[CodeController::class,'deleteEnroll']);
Route::get('searchEnroll/{key}',[CodeController::class,'searchEnroll']);



Route::post('addPapers',[PapersController::class,'addPapers']);
Route::get('viewPaper',[PapersController::class,'viewPaper']);
Route::put('updatePaper/{id}', [PapersController::class,'updatePaper']);
Route::get('getPapers/{id}', [PapersController::class,'getPapers']);
Route::get('getPaper',[PapersController::class,'getPaper']);
Route::delete('deletePapers/{id}',[PapersController::class,'deletePapers']);
Route::get('searchPapers/{key}',[PapersController::class,'searchPapers']);



Route::post('addMarks',[MarksController::class,'addMarks']);
Route::get('getMarks',[MarksController::class,'getMarks']);
Route::delete('deleteMarks/{id}',[MarksController::class,'deleteMarks']);
Route::get('getNewmarks',[MarksController::class,'getNewmarks']);
Route::get('searchMarks/{key}',[MarksController::class,'searchMarks']);
Route::put('updateMark/{id}', [MarksController::class,'updateMark']);
Route::get('getMark/{id}', [MarksController::class,'getMark']);



Route::post('addAnswerPdf',[AnswerpdfController::class,'addAnswerPdf']);
Route::get('getAnswerPdf',[AnswerpdfController::class,'getAnswerPdf']);
Route::delete('deleteAnswerPdf/{id}',[AnswerpdfController::class,'deleteAnswerPdf']);