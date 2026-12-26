import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Camera, Trophy, MapPin } from 'lucide-react';
import { TrailblazerService } from '@/services/trailblazerService';
// No props needed - English only
interface StatsData {
  totalPhotos: number;
  totalTrailblazers: number;
  uniqueLocations: number;
  todayUploads: number;
}
const content = {
  en: {
    title: "Community Impact",
    totalPhotos: "Photos Shared",
    totalTrailblazers: "Trailblazers",
    uniqueLocations: "Locations Captured",
    todayUploads: "Uploaded Today"
  },
  de: {
    title: "Gemeinschaftseinfluss",
    totalPhotos: "Geteilte Fotos",
    totalTrailblazers: "Wegbereiter",
    uniqueLocations: "Erfasste Orte",
    todayUploads: "Heute hochgeladen"
  },
  fr: {
    title: "Impact communautaire",
    totalPhotos: "Photos partagées",
    totalTrailblazers: "Pionniers",
    uniqueLocations: "Lieux capturés",
    todayUploads: "Téléchargées aujourd'hui"
  },
  'pt-BR': {
    title: "Impacto da comunidade",
    totalPhotos: "Fotos compartilhadas",
    totalTrailblazers: "Desbravadores",
    uniqueLocations: "Locais capturados",
    todayUploads: "Enviadas hoje"
  }
};
const SAFE = ['VERY_UNLIKELY', 'UNLIKELY'];
// Same approval rule as the gallery (usePhotoRotation).
export const isApprovedPhoto = (photo: { moderation_result?: any }): boolean => {
  const m = photo.moderation_result;
  return !!m && SAFE.includes(m.adult) && SAFE.includes(m.violence) && SAFE.includes(m.racy);
};
const CommunityStats: React.FC = () => {
  const [stats, setStats] = useState<StatsData>({
    totalPhotos: 0,
    totalTrailblazers: 0,
    uniqueLocations: 0,
    todayUploads: 0
  });
  const [loading, setLoading] = useState(true);
  const statsContent = content.en; // Always use English
  useEffect(() => {
    fetchCommunityStats();
  }, []);
  const fetchCommunityStats = async () => {
    try {
      // Count the same approved photos the gallery above displays, read from the
      // same data source, so the counter can never disagree with the photos shown.
      const { data: photoRows } = await (supabase as any)
        .from('photo_challenges')
        .select('stop_id, created_at, moderation_result')
        .not('moderation_result', 'is', null);
      const approved = ((photoRows || []) as any[]).filter(isApprovedPhoto);
      const totalPhotos = approved.length;

      // Get trailblazers count
      const trailblazerLeaderboard = await TrailblazerService.getTrailblazerLeaderboard(1000);
      const totalTrailblazers = trailblazerLeaderboard.length;

      const uniqueLocations = new Set(approved.map(item => item.stop_id)).size;

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayUploads = approved.filter(item => new Date(item.created_at) >= today).length;
      setStats({
        totalPhotos: totalPhotos || 0,
        totalTrailblazers,
        uniqueLocations,
        todayUploads: todayUploads || 0
      });
    } catch (error) {
      console.error('Error fetching community stats:', error);
    } finally {
      setLoading(false);
    }
  };
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };
  const statItems = [{
    icon: Camera,
    value: stats.totalPhotos,
    label: statsContent.totalPhotos,
    color: 'text-route66-primary'
  }, {
    icon: Trophy,
    value: stats.totalTrailblazers,
    label: statsContent.totalTrailblazers,
    color: 'text-route66-accent'
  }, {
    icon: MapPin,
    value: stats.uniqueLocations,
    label: statsContent.uniqueLocations,
    color: 'text-blue-600'
  }, {
    icon: Users,
    value: stats.todayUploads,
    label: statsContent.todayUploads,
    color: 'text-green-600'
  }];
  if (loading) {
    return <Card className="border-route66-border">
        <CardContent className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[...Array(4)].map((_, i) => <div key={i} className="text-center">
                <div className="w-10 h-10 bg-gray-200 rounded-full mx-auto mb-2 animate-pulse"></div>
                <div className="h-5 bg-gray-200 rounded mx-auto mb-1 animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded mx-auto animate-pulse"></div>
              </div>)}
          </div>
        </CardContent>
      </Card>;
  }
  return <Card className="border-route66-border bg-gradient-to-r from-route66-background to-route66-background-alt">
      <CardContent className="p-3">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {statItems.map((item, index) => <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm mb-1 ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
              <div className="text-lg font-bold text-route66-text-primary mb-1">
                {formatNumber(item.value)}
              </div>
              <div className="text-xs text-route66-text-secondary">
                {item.label}
              </div>
            </div>)}
        </div>
      </CardContent>
    </Card>;
};
export default CommunityStats;