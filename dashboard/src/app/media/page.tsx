"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Upload,
  Film,
  Image as ImageIcon,
  FileVideo,
  File,
  HardDrive,
  Cloud,
  Download,
  Trash2,
  FolderOpen,
} from "lucide-react";
import { mockMediaAssets } from "@/lib/mock-data";

const typeIcons: Record<string, React.ElementType> = {
  raw_footage: Film,
  edited_video: FileVideo,
  thumbnail: ImageIcon,
  other: File,
};

const typeColors: Record<string, string> = {
  raw_footage: "text-purple-400",
  edited_video: "text-blue-400",
  thumbnail: "text-green-400",
  other: "text-zinc-400",
};

const providerIcons: Record<string, React.ElementType> = {
  google_drive: Cloud,
  dropbox: Cloud,
  supabase_storage: HardDrive,
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

const totalSize = mockMediaAssets.reduce((sum, a) => sum + a.file_size_bytes, 0);

export default function MediaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Media Assets</h1>
          <p className="text-sm text-muted-foreground">
            Upload, manage, and track raw footage and edited videos.
          </p>
        </div>
        <Button className="gap-2">
          <Upload className="h-4 w-4" /> Upload Files
        </Button>
      </div>

      {/* Storage Overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-lg bg-purple-500/10 p-2">
              <Film className="h-4 w-4 text-purple-500" />
            </div>
            <div>
              <p className="text-lg font-bold">
                {mockMediaAssets.filter((a) => a.asset_type === "raw_footage").length}
              </p>
              <p className="text-xs text-muted-foreground">Raw Footage</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-lg bg-blue-500/10 p-2">
              <FileVideo className="h-4 w-4 text-blue-500" />
            </div>
            <div>
              <p className="text-lg font-bold">
                {mockMediaAssets.filter((a) => a.asset_type === "edited_video").length}
              </p>
              <p className="text-xs text-muted-foreground">Edited Videos</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="rounded-lg bg-amber-500/10 p-2">
              <HardDrive className="h-4 w-4 text-amber-500" />
            </div>
            <div>
              <p className="text-lg font-bold">{formatBytes(totalSize)}</p>
              <p className="text-xs text-muted-foreground">Total Storage</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upload Drop Zone */}
      <Card>
        <CardContent className="p-0">
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 p-10 transition-colors hover:border-primary/30 hover:bg-muted/20 cursor-pointer">
            <FolderOpen className="h-10 w-10 text-muted-foreground/40 mb-3" />
            <p className="text-sm font-medium">Drag and drop files here</p>
            <p className="text-xs text-muted-foreground mt-1">
              or click to browse. Supports .mov, .mp4, .png, .jpg
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Files Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Storage</TableHead>
                <TableHead>Uploaded By</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockMediaAssets.map((asset) => {
                const TypeIcon = typeIcons[asset.asset_type] || File;
                const ProviderIcon = providerIcons[asset.storage_provider] || Cloud;
                return (
                  <TableRow key={asset.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <TypeIcon className={`h-4 w-4 ${typeColors[asset.asset_type]}`} />
                        <span className="text-sm font-medium truncate max-w-[200px]">
                          {asset.file_name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[10px] capitalize">
                        {asset.asset_type.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {formatBytes(asset.file_size_bytes)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ProviderIcon className="h-3 w-3" />
                        {asset.storage_provider.replace("_", " ")}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{asset.uploaded_by}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          asset.status === "available"
                            ? "text-green-400 border-green-500/20"
                            : "text-yellow-400 border-yellow-500/20"
                        }
                      >
                        {asset.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Download className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
