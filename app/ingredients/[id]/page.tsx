'use client'

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getIngredient, updateIngredient, deleteIngredient } from '@/lib/ingredients';
import { Ingredient, IngredientStatus } from '@/lib/types';
import { ArrowLeft, ChevronRight, Edit, Trash2, Clock, Thermometer, Tag, FlaskConical, Warehouse, TestTubeDiagonal, Info, ShieldCheck, Archive, XCircle } from 'lucide-react';

const statusConfig: { [key in IngredientStatus]: { color: string; label: string; icon: React.ReactNode } } = {
    draft: { color: 'border-gray-300 bg-gray-100 text-gray-800', label: 'Draft', icon: <Info size={16} /> },
    quality_checked: { color: 'border-yellow-400 bg-yellow-50 text-yellow-800', label: 'Quality Checked', icon: <TestTubeDiagonal size={16} /> },
    approved: { color: 'border-green-400 bg-green-50 text-green-800', label: 'Approved', icon: <ShieldCheck size={16} /> },
    inactive: { color: 'border-red-400 bg-red-50 text-red-800', label: 'Inactive', icon: <Trash2 size={16} /> },
    out_of_stock: { color: 'border-orange-400 bg-orange-50 text-orange-800', label: 'Out of Stock', icon: <Archive size={16} /> },
    deleted: { color: 'border-stone-400 bg-stone-50 text-stone-800', label: 'Deleted', icon: <XCircle size={16} /> },
};

const DetailCard = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="bg-white rounded-2xl shadow-lg p-8 transition-all duration-300 ease-in-out hover:shadow-2xl">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">{title}</h3>
        {children}
    </div>
);

const DetailItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: React.ReactNode }) => (
    <div className="flex items-start">
        <div className="shrink-0 mr-4 text-green-500 pt-1">{icon}</div>
        <div>
            <p className="text-sm font-medium text-gray-500">{label}</p>
            <p className="text-lg font-semibold text-gray-900">{value}</p>
        </div>
    </div>
);

export default function IngredientPage() {
    const [ingredient, setIngredient] = useState<Ingredient | null>(null);
    const [newStatus, setNewStatus] = useState<IngredientStatus | null>(null);
    const { id } = useParams();
    const router = useRouter();

    useEffect(() => {
        if (typeof id === 'string') {
            getIngredient(id).then(data => {
                if (data) {
                    setIngredient(data);
                    setNewStatus(data.status);
                }
            });
        }
    }, [id]);

    const handleStatusChange = async () => {
        if (ingredient && newStatus && newStatus !== ingredient.status) {
            console.log("Ingredient: ", ingredient);
            
            const mappedIngredient = {
                id: ingredient.id,
                name: ingredient.name,
                description: ingredient.description,
                category: ingredient.category,
                allergies: ingredient.allergies,
                concentration: ingredient.concentration,
                storageLocation: ingredient.storageLocation,
                storage_location: ingredient.storageLocation,
                type: ingredient.type,
                shelfLifeInHours: ingredient.shelfLifeInHours,
                shelfLifeType: ingredient.shelfLifeType,
                status: newStatus,
                tags: ingredient.tags,
                unit: ingredient.unit,
                min_usage: ingredient.min_usage,
                max_usage: ingredient.max_usage,
                storage_temperature: ingredient.storage_temperature,
                shelf_life: ingredient.shelf_life,
                notes: ingredient.notes,
                nutritionalInfo: ingredient.nutritionalInfo,
            };
            await updateIngredient(mappedIngredient.id, mappedIngredient);
            setIngredient(mappedIngredient);
        }
    };

    const handleDelete = async () => {
        if (ingredient && window.confirm('Are you sure you want to delete this ingredient?')) {
            await deleteIngredient(ingredient.id);
            router.push('/ingredients');
        }
    };

    if (!ingredient) {
        return <div className="flex items-center justify-center h-screen text-lg font-semibold">Loading Ingredient...</div>;
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
                {/* Header Card */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                        <div>
                            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">{ingredient.name}</h1>
                            {ingredient.description && <p className="mt-3 text-lg text-gray-600 max-w-2xl">{ingredient.description}</p>}
                        </div>
                        <div className="flex items-center gap-2 shrink-0 mt-2 sm:mt-0">
                             <button onClick={() => router.back()} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">
                                <ArrowLeft size={16} /> Back
                            </button>
                            <button onClick={() => router.push(`/ingredients/${id}/edit`)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">
                                <Edit size={16} /> Edit
                            </button>
                            <button onClick={handleDelete} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors">
                                <Trash2 size={16} /> Delete
                            </button>
                        </div>
                    </div>
                    <div className={`mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold ${statusConfig[ingredient.status].color}`}>
                         {statusConfig[ingredient.status].icon} {statusConfig[ingredient.status].label}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <DetailCard title="Ingredient Details">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                                <DetailItem icon={<TestTubeDiagonal size={24} />} label="Concentration" value={ingredient.concentration} />
                                {ingredient.tags && ingredient.tags.length > 0 && (
                                    <div className="sm:col-span-2">
                                        <DetailItem icon={<Tag size={24} />} label="Tags" value={ingredient.tags.join(', ')} />
                                    </div>
                                )}
                            </div>
                        </DetailCard>

                        <DetailCard title="Storage">
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                                <DetailItem icon={<Warehouse size={24} />} label="Storage Location" value={ingredient.storageLocation} />
                                <DetailItem icon={<Clock size={24} />} label="Shelf Life" value={`${ingredient.shelfLifeInHours} hours`} />
                                {ingredient.storageLocation === 'refrigerator' && ingredient.storageTemperature !== undefined && (
                                    <DetailItem icon={<Thermometer size={24} />} label="Storage Temp" value={`${ingredient.storageTemperature}°C`} />
                                )}
                            </div>
                        </DetailCard>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                         <DetailCard title="Update Status">
                            <div className="flex flex-col space-y-3">
                                {(Object.keys(statusConfig) as IngredientStatus[]).map(status => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => setNewStatus(status)}
                                        className={`w-full py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 border-2 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
                                            newStatus === status
                                                ? statusConfig[status].color.replace('border-', 'border-2 border-') + ' shadow-inner'
                                                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:border-gray-300'
                                        }`}>
                                         {statusConfig[status].icon} {statusConfig[status].label}
                                    </button>
                                ))}
                            </div>
                            {newStatus !== ingredient.status && (
                                <div className="mt-6">
                                    <button 
                                        onClick={handleStatusChange} 
                                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center">
                                        Confirm Change <ChevronRight className="w-5 h-5 ml-1" />
                                    </button>
                                </div>
                            )}
                        </DetailCard>
                    </div>
                </div>
            </div>
        </div>
    );
}
