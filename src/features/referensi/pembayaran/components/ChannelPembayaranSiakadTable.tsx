import React, { useState } from "react";
import ListTable, {
  type Column,
} from "../../../../components/tables/ListTable";
import { IoPencil, IoTrash } from "react-icons/io5";
import ChannelPembayaranSiakadFormRow, {
  type ChannelPembayaranSiakad,
} from "./ChannelPembayaranSiakadFormRow";

export type { ChannelPembayaranSiakad };

interface ChannelPembayaranSiakadTableProps {
  data: ChannelPembayaranSiakad[];
  isAdding?: boolean;
  editingId?: string | null;
  onStartEdit?: (id: string) => void;
  onCancelEdit?: () => void;
  onSaveAdd?: (newItem: ChannelPembayaranSiakad) => void;
  onCancelAdd?: () => void;
  onUpdateItem?: (updatedItem: ChannelPembayaranSiakad) => void;
  onDeleteItem?: (item: ChannelPembayaranSiakad) => void;
  onValidationError?: () => void;
}

const ChannelPembayaranSiakadTable: React.FC<
  ChannelPembayaranSiakadTableProps
> = ({
  data,
  isAdding = false,
  editingId: controlledEditingId,
  onStartEdit,
  onCancelEdit,
  onSaveAdd,
  onCancelAdd,
  onUpdateItem,
  onDeleteItem,
  onValidationError,
}) => {
  // Fallback internal editingId when uncontrolled
  const [internalEditingId, setInternalEditingId] = useState<string | null>(
    null,
  );
  const editingId =
    controlledEditingId !== undefined ? controlledEditingId : internalEditingId;
  const setEditing = (id: string | null) => {
    if (controlledEditingId === undefined) {
      setInternalEditingId(id);
    } else if (id === null) {
      onCancelEdit?.();
    } else {
      onStartEdit?.(id);
    }
  };

  // Define columns matching Image 1
  const columns: Column<ChannelPembayaranSiakad>[] = [
    {
      key: "kode",
      header: "Kode",
      width: "12%",
    },
    {
      key: "nama",
      header: "Nama Channel Pembayaran Siakad",
      width: "38%",
    },
    {
      key: "logo",
      header: "Logo",
      width: "30%",
    },
    {
      key: "aktif",
      header: "Aktif",
      width: "10%",
      render: (item) => (
        <div className="flex justify-center items-center">
          {item.aktif ? (
            <span className="text-emerald-600 font-bold text-lg leading-none">
              ✓
            </span>
          ) : (
            <span className="text-red-600 font-bold text-lg leading-none">
              ✕
            </span>
          )}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      width: "10%",
      render: (item) => (
        <div className="flex justify-center space-x-1">
          <button
            type="button"
            onClick={() => setEditing(item.id)}
            className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-500 cursor-pointer transition-colors"
            title="Edit"
          >
            <IoPencil size={16} />
          </button>
          <button
            type="button"
            onClick={() => onDeleteItem?.(item)}
            className="p-1.5 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer transition-colors"
            title="Hapus"
          >
            <IoTrash size={16} />
          </button>
        </div>
      ),
    },
  ];

  // Custom row render for in-place inline editing (Image 2)
  const renderCustomRow = (item: ChannelPembayaranSiakad) => {
    if (editingId === item.id) {
      return (
        <ChannelPembayaranSiakadFormRow
          key={item.id}
          initialData={item}
          isEdit={true}
          onSave={(updated) => {
            onUpdateItem?.(updated);
            if (controlledEditingId === undefined) {
              setInternalEditingId(null);
            }
          }}
          onCancel={() => setEditing(null)}
          onValidationError={onValidationError}
        />
      );
    }
    return undefined;
  };

  return (
    <div className="shadow-md rounded-md overflow-hidden text-xs">
      <ListTable
        data={data}
        columns={columns}
        rowKey={(item) => item.id}
        emptyMessage="Data kosong"
        className="w-full"
        headerClassName="text-white"
        rowClassName={(item, index) =>
          index % 2 === 0 ? "bg-gray-50" : "bg-white"
        }
        topRow={
          isAdding ? (
            <ChannelPembayaranSiakadFormRow
              isEdit={false}
              onSave={(newItem) => onSaveAdd?.(newItem)}
              onCancel={() => onCancelAdd?.()}
              onValidationError={onValidationError}
            />
          ) : undefined
        }
        customRow={renderCustomRow}
        showFooter={false}
        pageSize={50}
      />
    </div>
  );
};

export default ChannelPembayaranSiakadTable;
