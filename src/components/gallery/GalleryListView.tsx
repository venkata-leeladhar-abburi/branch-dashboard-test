import { Edit, Trash2, Upload, ArrowUpDown, MoreHorizontal, Globe, Lock, Users } from 'lucide-react';

interface GalleryListViewProps {
  categories: any[];
  onEditCategory: (category: any) => void;
}

export function GalleryListView({ categories, onEditCategory }: GalleryListViewProps) {
  const getVisibilityIcon = (visibility: string) => {
    switch (visibility) {
      case 'public':
        return <Globe className="w-3 h-3" />;
      case 'private':
        return <Lock className="w-3 h-3" />;
      case 'branch':
        return <Users className="w-3 h-3" />;
      default:
        return <Globe className="w-3 h-3" />;
    }
  };

  const getVisibilityColor = (visibility: string) => {
    switch (visibility) {
      case 'public':
        return 'bg-[#D1FAE5] text-[#065F46]';
      case 'private':
        return 'bg-[#FEE2E2] text-[#991B1B]';
      case 'branch':
        return 'bg-[#DBEAFE] text-[#1E40AF]';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280]';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              CATEGORY NAME ↓
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              PHOTO COUNT
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              CREATED DATE
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              LAST UPDATED
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              VISIBILITY
            </th>
            <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
              ACTIONS
            </th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr
              key={category.id}
              className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors"
            >
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <img
                    src={category.coverImage}
                    alt={category.name}
                    className="w-16 h-10 object-cover rounded"
                  />
                  <span className="text-sm font-medium text-[#1A1A1A]">{category.name}</span>
                </div>
              </td>
              <td className="py-4 px-6">
                <span className="text-sm text-[#1A1A1A] font-semibold">{category.photoCount}</span>
              </td>
              <td className="py-4 px-6 text-sm text-[#6B7280]">
                {new Date(category.dateCreated).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </td>
              <td className="py-4 px-6 text-sm text-[#6B7280]">
                {new Date(category.lastUpdated).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </td>
              <td className="py-4 px-6">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${getVisibilityColor(
                    category.visibility
                  )}`}
                >
                  {getVisibilityIcon(category.visibility)}
                  <span className="capitalize">{category.visibility}</span>
                </span>
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onEditCategory(category)}
                    className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4 text-[#6B7280]" />
                  </button>
                  <button
                    className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors"
                    title="Add Photos"
                  >
                    <Upload className="w-4 h-4 text-[#6B7280]" />
                  </button>
                  <button
                    className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors"
                    title="Reorder"
                  >
                    <ArrowUpDown className="w-4 h-4 text-[#6B7280]" />
                  </button>
                  <button
                    className="p-1.5 hover:bg-[#FEE2E2] rounded transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-[#EF4444]" />
                  </button>
                  <button className="p-1.5 hover:bg-[#E5E7EB] rounded transition-colors" title="More">
                    <MoreHorizontal className="w-4 h-4 text-[#6B7280]" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
