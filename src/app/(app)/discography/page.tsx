import { PageHeader } from "@/components/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { discography } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { DiscographyAiTool } from "./discography-ai-tool";
import { Music } from "lucide-react";

export default function DiscographyPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Discography"
        description="Explore the complete collection of Foo Fighters albums."
      />
      
      <Card>
        <CardContent className="p-6">
          <DiscographyAiTool />
        </CardContent>
      </Card>

      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
        {discography.map((album) => {
          const coverArt = PlaceHolderImages.find(
            (img) => img.id === album.coverArtId
          );
          return (
            <Card key={album.id} className="overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                {coverArt && (
                  <div className="relative h-48 w-full sm:h-auto sm:w-48 flex-shrink-0">
                    <Image
                      src={coverArt.imageUrl}
                      alt={`Cover for ${album.title}`}
                      fill
                      className="object-cover"
                      data-ai-hint={coverArt.imageHint}
                    />
                  </div>
                )}
                <div className="flex-grow p-6">
                  <h3 className="font-headline text-xl font-semibold">
                    {album.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{album.year}</p>
                  <Accordion type="single" collapsible className="w-full mt-4">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Tracklist</AccordionTrigger>
                      <AccordionContent>
                        <ol className="space-y-2 text-sm">
                          {album.tracks.map((track) => (
                            <li
                              key={track.number}
                              className="flex justify-between items-center"
                            >
                              <span className="flex items-center gap-2">
                                <Music className="h-4 w-4 text-muted-foreground"/>
                                {track.number}. {track.title}
                              </span>
                              <span>{track.duration}</span>
                            </li>
                          ))}
                        </ol>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
