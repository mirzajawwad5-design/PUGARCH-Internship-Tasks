<?php

namespace App\Http\Controllers;

use App\Models\Complaint;
use Illuminate\Http\Request;

class ComplaintController extends Controller
{
    public function index()
    {
        return response()->json(
            Complaint::with('facility')->get()
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'description' => 'required|string',
            'status' => 'required|string'
        ]);

        return response()->json(
            Complaint::create($data), 201
        );
    }

    public function show(Complaint $complaint)
    {
        return response()->json(
            $complaint->load('facility')
        );
    }

    public function update(Request $request, Complaint $complaint)
    {
        $data = $request->validate([
            'facility_id' => 'sometimes|required|exists:facilities,id',
            'description' => 'sometimes|required|string',
            'status' => 'sometimes|required|string'
        ]);

        $complaint->update($data);

        return response()->json($complaint);
    }

    public function destroy(Complaint $complaint)
    {
        $complaint->delete();

        return response()->json([
            'message' => 'Complaint deleted successfully'
        ]);
    }
}
