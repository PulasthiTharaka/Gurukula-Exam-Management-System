<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Papers;

class PapersController extends Controller
{
    function addPapers(Request $req)
    {
        $papers=new Papers;
        $papers->batch=$req->input('batch');
        $papers->title=$req->input('title');
        $papers->time=$req->input('time');
        $papers->duration=$req->input('duration');
        $papers->files=$req->file('files')->store('public/files/exams');
        $papers->save();

        return $papers;
    }


    function getPaper()
    {
        return Papers::all();
    }

    function deletePapers($id)
    {
        $result=Papers::where('id',$id)->delete();
        if($result)
        {
            return ["result"=>"Papers Deleted"];
        }else
        {
            return ["result"=>"Can Not Deleted Papers"];
        }
    }

    function searchPapers($key){

        return Papers::where('title' , 'Like' , "%$key%")->get();

    }

    function viewPaper()
    {
        return Papers::all();
    }

   function getPapers($id)
   {
       return Papers::find($id);
   }
    
   function updatePaper(Request $req){
     
    $papers=Papers::find($req->route('id'));
    $papers->batch=$req->input('batch');
    $papers->title=$req->input('title');
    $papers->time=$req->input('time');
    $papers->duration=$req->input('duration');
    $papers->save();
    return $papers;
   }  

}