<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Answerpdf;

class AnswerpdfController extends Controller
{
    function addAnswerPdf(Request $req)
    {
        $answerpdf=new Answerpdf;
        $answerpdf->sid=$req->input('sid');
        $answerpdf->sfiles=$req->file('sfiles')->store('public.exams');
        $answerpdf->save();

        return $answerpdf;
    }


    function getAnswerPdf()
    {
        return Answerpdf::all();
    }

    function deleteAnswerPdf($id)
    {
        $result=Answerpdf::where('id',$id)->delete();
        if($result)
        {
            return ["result"=>"Answer PDF Deleted"];
        }else
        {
            return ["result"=>"Can Not Deleted Answer PDF"];
        }
    }

}