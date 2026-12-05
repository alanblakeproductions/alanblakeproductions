import { Component, HostListener, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem} from '@angular/cdk/drag-drop';
import { ShotmakerLocationsComponent } from './shotmaker-locations.component';
import { ShotmakerShadowsComponent } from './shotmaker-shadows.component';
import { ShotmakerShotlistComponent } from './shotmaker-shotlist.component';
import { ShotmakerProject } from './../util/models';
import { BrowserStorageService } from './../service/browser-storage.service';
import { GoogleDriveService } from './../service/google-drive.service';
import { Observable, BehaviorSubject, Subject, of } from 'rxjs';
import { map, switchMap, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-shotmaker-project',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    CdkDrag,
    CdkDropList,
    CdkDropListGroup,
    ShotmakerLocationsComponent,
    ShotmakerShadowsComponent,
    ShotmakerShotlistComponent,
  ],
  templateUrl: './shotmaker-project.component.html',
  styleUrl: './shotmaker-project.component.less'
})
export class ShotmakerProjectComponent implements OnInit {

  SHOTMAKER_PROJECTS: Record<string, ShotmakerProject> = {
    "ballad-of-the-night-owl": {
      id: "ballad-of-the-night-owl",
      summary: {
        title: "Ballad of the Night Owl",
      },
      shotlist: undefined,
      shadows: undefined,
      video: undefined,
      locations: {
        enabled: true,
        googleDriveFolderId: "1d20CsOIaQqeJh-GZnLLub08OJnrOh9ZO",
        googleDriveScenesUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS4b9qDkAnSYCoiOtpkEC9xKL6OvtDCfRmXe2a-GZqAM9NngFwrGe_aPVNlD8aWzh1oho2odaQ_szmE/pub?gid=1319809646&single=true&output=tsv",
        googleDriveLocationsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS4b9qDkAnSYCoiOtpkEC9xKL6OvtDCfRmXe2a-GZqAM9NngFwrGe_aPVNlD8aWzh1oho2odaQ_szmE/pub?gid=825830746&single=true&output=tsv",
        googleDriveLocationOptionsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS4b9qDkAnSYCoiOtpkEC9xKL6OvtDCfRmXe2a-GZqAM9NngFwrGe_aPVNlD8aWzh1oho2odaQ_szmE/pub?gid=2118767106&single=true&output=tsv",
        googleDriveFilmDaysUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS4b9qDkAnSYCoiOtpkEC9xKL6OvtDCfRmXe2a-GZqAM9NngFwrGe_aPVNlD8aWzh1oho2odaQ_szmE/pub?gid=1781072839&single=true&output=tsv",
      },
    },
    "calves": {
      id: "calves",
      summary: {
        title: "Calves",
      },
      shotlist: {
        file: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTI-5bS3GM7InzhWAUMbpkwwKNcirrXwpWvIyh1ZcOTFC8tCB3XjsmPS6336Vvf82UNebAaWkJgNT6X/pub?gid=204330880&single=true&output=tsv",
        blocking: false,
      },
      shadows: undefined,
      video: undefined,
      locations: {
        enabled: false,
        googleDriveFolderId: "disabled",
        googleDriveScenesUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTI-5bS3GM7InzhWAUMbpkwwKNcirrXwpWvIyh1ZcOTFC8tCB3XjsmPS6336Vvf82UNebAaWkJgNT6X/pub?gid=1085775759&single=true&output=tsv",
        googleDriveLocationsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTI-5bS3GM7InzhWAUMbpkwwKNcirrXwpWvIyh1ZcOTFC8tCB3XjsmPS6336Vvf82UNebAaWkJgNT6X/pub?gid=1313844278&single=true&output=tsv",
        googleDriveLocationOptionsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTI-5bS3GM7InzhWAUMbpkwwKNcirrXwpWvIyh1ZcOTFC8tCB3XjsmPS6336Vvf82UNebAaWkJgNT6X/pub?gid=743009682&single=true&output=tsv",
        googleDriveFilmDaysUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTI-5bS3GM7InzhWAUMbpkwwKNcirrXwpWvIyh1ZcOTFC8tCB3XjsmPS6336Vvf82UNebAaWkJgNT6X/pub?gid=406112766&single=true&output=tsv",
      },
    },
    "colorblind": {
      id: "colorblind",
      summary: {
        title: "Colorblind",
      },
      shotlist: {
        file: "assets/shotmaker/colorblind.shotlist.csv",
        blocking: false,
      },
      shadows: {
        file: "assets/shotmaker/colorblind.shadows.csv",
      },
      video: {
        link: "assets/shotmaker/colorblind-demo-v4.mov",
      },
      locations: undefined,
    },
    "love-me-knot-ep-5": {
       id: "love-me-knot-ep-5",
       summary: {
         title: "Love Me (K)not: Episode 5",
       },
       shotlist: {
         file: "assets/shotmaker/love-me-knot-ep-5.shotlist.csv",
         blocking: false,
       },
       shadows: undefined,
       video: undefined,
       locations: undefined,
    },
    "love-me-knot-ep-6": {
       id: "love-me-knot-ep-6",
       summary: {
         title: "Love Me (K)not: Episode 6",
       },
       shotlist: {
         file: "assets/shotmaker/love-me-knot-ep-6.shotlist.csv",
         blocking: false,
       },
       shadows: undefined,
       video: undefined,
       locations: undefined,
    },
    "movies-like-this": {
      id: "movies-like-this",
      summary: {
        title: "Movies Like This",
      },
      shotlist: {
        file: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTNgUVWmIIew3uABDoLjrlD_kcrpp66FIJFI276xdH67L0g1Luy9bKf8poMfIhUJj-XoAWK4glpOOP-/pub?gid=204330880&single=true&output=tsv",
        blocking: true,
      },
      shadows: undefined,
      video: {
        link: "assets/shotmaker/movies-like-this-v1.mov",
      },
      locations: {
        enabled: false,
        googleDriveFolderId: "disabled",
        googleDriveScenesUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTNgUVWmIIew3uABDoLjrlD_kcrpp66FIJFI276xdH67L0g1Luy9bKf8poMfIhUJj-XoAWK4glpOOP-/pub?gid=1085775759&single=true&output=tsv",
        googleDriveLocationsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTNgUVWmIIew3uABDoLjrlD_kcrpp66FIJFI276xdH67L0g1Luy9bKf8poMfIhUJj-XoAWK4glpOOP-/pub?gid=1313844278&single=true&output=tsv",
        googleDriveLocationOptionsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTNgUVWmIIew3uABDoLjrlD_kcrpp66FIJFI276xdH67L0g1Luy9bKf8poMfIhUJj-XoAWK4glpOOP-/pub?gid=743009682&single=true&output=tsv",
        googleDriveFilmDaysUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTNgUVWmIIew3uABDoLjrlD_kcrpp66FIJFI276xdH67L0g1Luy9bKf8poMfIhUJj-XoAWK4glpOOP-/pub?gid=406112766&single=true&output=tsv",
      },
    },
     "mugged": {
       id: "mugged",
       summary: {
         title: "Mugged",
       },
       shotlist: {
         file: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZqGCJ9aRUOzod-3Rl3_2inzmgWFq9eL3oEjxEHAtGBjotwhFBxQ4NC-z9JvYDTm0THySMJeb-IiZd/pub?gid=204330880&single=true&output=tsv",
         blocking: true,
       },
       shadows: undefined,
       video: undefined,
       locations: {
         enabled: false,
         googleDriveFolderId: "disabled",
         googleDriveScenesUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZqGCJ9aRUOzod-3Rl3_2inzmgWFq9eL3oEjxEHAtGBjotwhFBxQ4NC-z9JvYDTm0THySMJeb-IiZd/pub?gid=1085775759&single=true&output=tsv",
         googleDriveLocationsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZqGCJ9aRUOzod-3Rl3_2inzmgWFq9eL3oEjxEHAtGBjotwhFBxQ4NC-z9JvYDTm0THySMJeb-IiZd/pub?gid=1313844278&single=true&output=tsv",
         googleDriveLocationOptionsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZqGCJ9aRUOzod-3Rl3_2inzmgWFq9eL3oEjxEHAtGBjotwhFBxQ4NC-z9JvYDTm0THySMJeb-IiZd/pub?gid=743009682&single=true&output=tsv",
         googleDriveFilmDaysUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZqGCJ9aRUOzod-3Rl3_2inzmgWFq9eL3oEjxEHAtGBjotwhFBxQ4NC-z9JvYDTm0THySMJeb-IiZd/pub?gid=406112766&single=true&output=tsv",
       },
     },
    "nest": {
      id: "nest",
      summary: {
        title: "Nest",
      },
      shotlist: {
        file: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTPG08asnmC-gheu8iiyrZki8KgGopsjRwo0UuOIl9ZjNtU1LPL9kZCbmpbCnFmnbk_XeQl916NeOAz/pub?gid=204330880&single=true&output=tsv",
        blocking: false,
      },
      shadows: undefined,
      video: undefined,
      locations: {
        enabled: false,
        googleDriveFolderId: "disabled",
        googleDriveScenesUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTPG08asnmC-gheu8iiyrZki8KgGopsjRwo0UuOIl9ZjNtU1LPL9kZCbmpbCnFmnbk_XeQl916NeOAz/pub?gid=1085775759&single=true&output=tsv",
        googleDriveLocationsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTPG08asnmC-gheu8iiyrZki8KgGopsjRwo0UuOIl9ZjNtU1LPL9kZCbmpbCnFmnbk_XeQl916NeOAz/pub?gid=1313844278&single=true&output=tsv",
        googleDriveLocationOptionsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTPG08asnmC-gheu8iiyrZki8KgGopsjRwo0UuOIl9ZjNtU1LPL9kZCbmpbCnFmnbk_XeQl916NeOAz/pub?gid=743009682&single=true&output=tsv",
        googleDriveFilmDaysUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTPG08asnmC-gheu8iiyrZki8KgGopsjRwo0UuOIl9ZjNtU1LPL9kZCbmpbCnFmnbk_XeQl916NeOAz/pub?gid=406112766&single=true&output=tsv",
      },
    },
    "window-sadness": {
      id: "window-sadness",
      summary: {
        title: "Window Sadness",
      },
      shotlist: {
        file: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTINXtsDGxORjxeHGmTMf2lrCCwnM10KhM7_XhW-iR0JfkJ65uolDq-D4G_Bs7OT_FdVlGbcw-yVUp1/pub?gid=204330880&single=true&output=tsv",
        blocking: false,
      },
      shadows: undefined,
      video: undefined,
      locations: {
        enabled: false,
        googleDriveFolderId: "disabled",
        googleDriveScenesUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTINXtsDGxORjxeHGmTMf2lrCCwnM10KhM7_XhW-iR0JfkJ65uolDq-D4G_Bs7OT_FdVlGbcw-yVUp1/pub?gid=1085775759&single=true&output=tsv",
        googleDriveLocationsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTINXtsDGxORjxeHGmTMf2lrCCwnM10KhM7_XhW-iR0JfkJ65uolDq-D4G_Bs7OT_FdVlGbcw-yVUp1/pub?gid=1313844278&single=true&output=tsv",
        googleDriveLocationOptionsUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTINXtsDGxORjxeHGmTMf2lrCCwnM10KhM7_XhW-iR0JfkJ65uolDq-D4G_Bs7OT_FdVlGbcw-yVUp1/pub?gid=743009682&single=true&output=tsv",
        googleDriveFilmDaysUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTINXtsDGxORjxeHGmTMf2lrCCwnM10KhM7_XhW-iR0JfkJ65uolDq-D4G_Bs7OT_FdVlGbcw-yVUp1/pub?gid=406112766&single=true&output=tsv",
      },
    },
  };

  project: ShotmakerProject = {} as ShotmakerProject;
  tab: string | undefined = "";
  isLoggedIn: boolean = false;

  constructor(
    private googleService: GoogleDriveService,
    private http: HttpClient,
    private route: ActivatedRoute,
    private browserStorageService: BrowserStorageService
  ) {
  }

  ngOnInit(): void {
    this.googleService.getAuthStatus().subscribe((authStatus) => {
      this.onAuthStatusChange(authStatus);
    });

    this.route.params.pipe(map(params => params['projectId']), distinctUntilChanged()).subscribe(projectId => {
      this.project = this.SHOTMAKER_PROJECTS[projectId];
    });

    this.route.queryParams.subscribe(params => {
      this.tab = params['tab'];
    });

    var googleAccessToken = this.browserStorageService.getGoogleAccessToken();
    if (googleAccessToken) {
      this.onAuthStatusChange(true);
    }
  }

  onAuthStatusChange(isLoggedIn: boolean): void {
    this.isLoggedIn = isLoggedIn;
  }

  login(): void {
    this.googleService.login();
  }

  logout(): void {
    this.googleService.logout();
  }
}
