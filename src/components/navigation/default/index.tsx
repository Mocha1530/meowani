import { ClapperboardIcon, SlidersHorizontalIcon, TagsIcon } from "lucide-react";

import { NavFilters } from "@/components/navigation/default/nav-filters";
import { NavHeader } from "@/components/navigation/default/nav-header";
import { NavMain } from "@/components/navigation/default/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { formatEnums, genreEnums } from "@/constants/anilist/enums";
import { routes } from "@/lib/routes";

const filters = [
  {
    title: "Type",
    icon: <ClapperboardIcon />,
    defaultOpen: true,
    items: formatEnums.map(({ normal, query }) => ({
      title: normal,
      url: routes.browse({ formats: query }),
    })),
  },
  {
    title: "Genre",
    icon: <TagsIcon />,
    items: genreEnums.map((genre) => ({
      title: genre,
      url: routes.browse({ genres: genre }),
    })),
  },
  {
    title: "Discover",
    icon: <SlidersHorizontalIcon />,
    items: [
      { title: "Trending", url: routes.browse({ sort: "TRENDING_DESC" }) },
      { title: "Most Popular", url: routes.browse({ sort: "POPULARITY_DESC" }) },
      { title: "Top Rated", url: routes.browse({ sort: "SCORE_DESC" }) },
    ],
  },
];

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="select-none">
        <NavHeader />
      </SidebarHeader>
      <SidebarContent className="select-none">
        <NavMain />
        <SidebarSeparator className="data-horizontal:w-auto" />
        <NavFilters items={filters} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
