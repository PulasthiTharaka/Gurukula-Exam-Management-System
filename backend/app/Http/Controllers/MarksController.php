<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Marks;
use Illuminate\Support\Facades\DB;

class MarksController extends Controller
{
    //
    function addMarks(Request $req)
    {
        $req->validate([
            'sid'=>'required',
            'smarks'=>'required',
        ]);    
        
        $marks= new Marks;
        $marks->sid=$req->input('sid');
        $marks->smarks=$req->input('smarks');
        $marks->save();
       return $marks;
       

    }


    function getMarks()
    {
        return Marks::all();
    }

    function deleteMarks($id)
    {
      $result=Marks::where('id',$id)->delete();
      if($result)
      {
          return ["result"=>"Marks Deleted"];
      }else
      {
          return ["result"=>"Can Not Deleted Marks"];
      }  
    }

    function getNewmarks(Request $req)
    {
        
        return DB::select('select * from marks order by CAST(smarks AS UNSIGNED) DESC');
    }
    
  
    function searchMarks($key){

        return Marks::where('smarks' , 'Like' , "%$key%")->get();

    }

    function getMark($id)
    {
        return Marks::find($id);
    }
     
    function updateMark(Request $req){
      
     $marks=Marks::find($req->route('id'));
     $marks->sid=$req->input('sid');
     $marks->smarks=$req->input('smarks');
     $marks->save();
     return $marks;
    }  
    
}