import React, { useState, useMemo } from 'react';
import Navbar from '../components/layout/Navbar';
import { useComplaints } from '../hooks/useComplaints';
import ComplaintCard from '../components/complaints/ComplaintCard';
import ComplaintFormModal from '../components/complaints/ComplaintFormModal';
import DeleteModal from '../components/complaints/DeleteModal';
import ComplaintFilterBar from '../components/complaints/ComplaintFilterBar';
import { Plus } from 'lucide-react';

export default function Complaints() {
  const { complaints, addComplaint, updateComplaint, deleteComplaint, toggleLike, addComment } = useComplaints();
  
  const [modal, setModal] = useState({ type: null, complaint: null });
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredComplaints = useMemo(() => {
    return complaints.filter(c => {
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      return true;
    });
  }, [complaints, categoryFilter, statusFilter]);

  const openCreate = () => setModal({ type: 'create', complaint: null });
  const openEdit = (comp) => setModal({ type: 'edit', complaint: comp });
  const openDelete = (comp) => setModal({ type: 'delete', complaint: comp });
  const closeModal = () => setModal({ type: null, complaint: null });

  const handleSave = (data) => {
    if (modal.type === 'create') {
      addComplaint(data);
    } else if (modal.type === 'edit' && modal.complaint) {
      updateComplaint(modal.complaint.id, data);
    }
    closeModal();
  };

  const handleDelete = () => {
    if (modal.complaint) {
      deleteComplaint(modal.complaint.id);
    }
    closeModal();
  };

  return (
    <div className="min-h-screen bg-[#F6F5F2] flex flex-col font-sans">
      <Navbar activePage="complaint-box" />

      <main className="flex-grow px-4 md:px-10 lg:px-16 xl:px-24 py-10 max-w-[1000px] mx-auto w-full">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-8 flex-col sm:flex-row gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-black leading-tight tracking-tight">
              Complaint Box
            </h1>
            <p className="text-sm text-gray-600 mt-2 font-medium max-w-lg">
              Describe your issue or suggestion, such as a technical problem or BootCamp concern.
            </p>
          </div>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 px-6 py-3 border-2 border-black bg-[#FFD500] text-xs font-black uppercase tracking-widest shadow-[4px_4px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all shrink-0 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <Plus className="w-4 h-4" strokeWidth={3} />
            NEW COMPLAINT
          </button>
        </div>

        {/* Filter Section */}
        <div className="flex justify-end mb-6">
          <ComplaintFilterBar 
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />
        </div>

        {/* Complaints List */}
        <div className="flex flex-col">
          {filteredComplaints.length === 0 ? (
            <div className="border-2 border-black border-dashed py-16 flex flex-col items-center gap-4 text-center bg-white shadow-[4px_4px_0_0_rgb(0,0,0)]">
              <p className="text-lg font-black text-black uppercase tracking-widest">No complaints found</p>
              <p className="text-sm text-gray-600">Try adjusting your filters or create a new one.</p>
            </div>
          ) : (
            filteredComplaints.map(complaint => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onEdit={openEdit}
                onDelete={openDelete}
                onLike={toggleLike}
                onComment={addComment}
              />
            ))
          )}
        </div>
        
        <div className="h-16" />
      </main>

      {/* Modals */}
      {(modal.type === 'create' || modal.type === 'edit') && (
        <ComplaintFormModal
          mode={modal.type}
          complaint={modal.complaint}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}

      {modal.type === 'delete' && (
        <DeleteModal
          onClose={closeModal}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
