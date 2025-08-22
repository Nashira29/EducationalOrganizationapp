import React, { useState } from 'react';
import { Megaphone, Plus, Search, Calendar, User, Pin, MessageCircle, Eye } from 'lucide-react';

const Announcements: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const announcements = [
    {
      id: 1,
      title: 'Winter Break Schedule Update',
      content: 'Please note the updated winter break schedule. Classes will resume on January 8th, 2025. All students and faculty should plan accordingly.',
      category: 'schedule',
      author: 'Dr. Sarah Wilson',
      date: '2025-01-05',
      pinned: true,
      views: 145,
      comments: 8,
      priority: 'high'
    },
    {
      id: 2,
      title: 'Science Fair Registration Open',
      content: 'Registration is now open for the annual Science Fair scheduled for January 22nd. Students can submit their project proposals through the student portal.',
      category: 'events',
      author: 'Prof. Michael Chen',
      date: '2025-01-04',
      pinned: true,
      views: 89,
      comments: 12,
      priority: 'high'
    },
    {
      id: 3,
      title: 'Library Hours Extension',
      content: 'The library will now be open until 10 PM on weekdays to accommodate students preparing for mid-term examinations.',
      category: 'facilities',
      author: 'Ms. Emily Davis',
      date: '2025-01-03',
      pinned: false,
      views: 67,
      comments: 3,
      priority: 'medium'
    },
    {
      id: 4,
      title: 'New Teacher Orientation',
      content: 'Welcome session for new faculty members will be held on January 10th in the main auditorium. All department heads are expected to attend.',
      category: 'staff',
      author: 'Mr. James Rodriguez',
      date: '2025-01-02',
      pinned: false,
      views: 34,
      comments: 5,
      priority: 'medium'
    },
    {
      id: 5,
      title: 'Technology Upgrade Notice',
      content: 'The computer lab will be undergoing technology upgrades from January 15th to 17th. Please schedule accordingly.',
      category: 'technology',
      author: 'Dr. Anna Thompson',
      date: '2025-01-01',
      pinned: false,
      views: 92,
      comments: 7,
      priority: 'low'
    },
    {
      id: 6,
      title: 'Art Exhibition Planning',
      content: 'Students interested in participating in the spring art exhibition should submit their portfolios by February 1st.',
      category: 'events',
      author: 'Ms. Lisa Garcia',
      date: '2024-12-30',
      pinned: false,
      views: 56,
      comments: 9,
      priority: 'medium'
    }
  ];

  const categories = ['all', 'schedule', 'events', 'facilities', 'staff', 'technology'];

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || announcement.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort by pinned first, then by date
  const sortedAnnouncements = filteredAnnouncements.sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      schedule: 'bg-blue-100 text-blue-800',
      events: 'bg-emerald-100 text-emerald-800',
      facilities: 'bg-purple-100 text-purple-800',
      staff: 'bg-amber-100 text-amber-800',
      technology: 'bg-red-100 text-red-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-amber-500';
      case 'low': return 'border-l-emerald-500';
      default: return 'border-l-gray-300';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600 mt-1">Manage institutional communications and updates</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors duration-200">
          <Plus className="w-4 h-4" />
          <span>New Announcement</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Announcements</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{announcements.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Megaphone className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pinned</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {announcements.filter(a => a.pinned).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
              <Pin className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Views</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {announcements.reduce((acc, a) => acc + a.views, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Comments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {announcements.reduce((acc, a) => acc + a.comments, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search announcements by title, content, or author..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <select
              className="border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {sortedAnnouncements.map((announcement) => (
          <div 
            key={announcement.id} 
            className={`bg-white rounded-xl shadow-sm border-l-4 ${getPriorityColor(announcement.priority)} border-r border-t border-b border-gray-200 hover:shadow-md transition-all duration-200`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {announcement.pinned && (
                      <Pin className="w-4 h-4 text-amber-500" />
                    )}
                    <h3 className="text-lg font-semibold text-gray-900">{announcement.title}</h3>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getCategoryColor(announcement.category)}`}>
                      {announcement.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{announcement.content}</p>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{announcement.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(announcement.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{announcement.views} views</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{announcement.comments} comments</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  <button className="px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200">
                    View Details
                  </button>
                  <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                    Edit
                  </button>
                  {!announcement.pinned && (
                    <button className="px-3 py-2 text-sm font-medium text-amber-600 hover:bg-amber-50 rounded-lg transition-colors duration-200">
                      Pin
                    </button>
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  Priority: <span className="capitalize font-medium">{announcement.priority}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedAnnouncements.length === 0 && (
        <div className="text-center py-12">
          <Megaphone className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No announcements found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default Announcements;