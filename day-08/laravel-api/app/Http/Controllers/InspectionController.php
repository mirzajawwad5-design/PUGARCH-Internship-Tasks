<?php

namespace App\Http\Controllers;

use App\Models\Inspection;
use Illuminate\Http\Request;

class InspectionController extends Controller
{
    public function index()
    {
        return response()->json(
            Inspection::with('facility')->get()
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'inspection_date' => 'required|date',
            'status' => 'required|string',
            'remarks' => 'nullable|string'
        ]);

        return response()->json(
            Inspection::create($data), 201
        );
    }

    public function show(Inspection $inspection)
    {
        return response()->json(
            $inspection->load('facility')
        );
    }

    public function update(Request $request, Inspection $inspection)
    {
        $data = $request->validate([
            'facility_id' => 'sometimes|required|exists:facilities,id',
            'inspection_date' => 'sometimes|required|date',
            'status' => 'sometimes|required|string',
            'remarks' => 'nullable|string'
        ]);

        $inspection->update($data);

        return response()->json($inspection);
    }

    public function destroy(Inspection $inspection)
    {
        $inspection->delete();

        return response()->json([
            'message' => 'Inspection deleted successfully'
        ]);
    }
}
