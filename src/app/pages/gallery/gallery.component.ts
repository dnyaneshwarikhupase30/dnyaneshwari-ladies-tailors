import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})

export class GalleryComponent implements OnInit {

  constructor() { }
galleryPhotos = [
    { url: 'assets/images/blouse1.jpg', caption: 'Designer blouse 1' },
    { url: 'assets/images/blouse2.jpg', caption: 'Blouse with piko' },
    { url: 'assets/images/fall1.jpg', caption: 'Fall work example' },
    { url: 'assets/images/alteration1.jpg', caption: 'Before/After alteration' }
  ];
  ngOnInit(): void {
  }

}
