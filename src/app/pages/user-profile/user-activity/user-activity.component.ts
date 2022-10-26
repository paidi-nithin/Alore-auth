import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-activity',
  templateUrl: './user-activity.component.html',
  styleUrls: ['./user-activity.component.scss']
})
export class UserActivityComponent implements OnInit {
  
  loader: boolean = true;
  activityItem: any[] = []
  campId: any = '';
  shortName: string = '';
  subShortName: string = '';


  constructor() { }

  ngOnInit(): void {
  }

  getActivity(activity: number): any {
    switch (activity) {
      case 1:
        return {
          style: 'small',
          icon: '',
          title: ''
        }
      case 2:
        return {
          style: 'small',
          icon: '',
          title: ''
        }
      case 3:
        return {
          style: 'success',
          icon: '#success',
          title: 'Campaign started successfully'
        }
        break;
      case 4:
        return {
          style: 'warning',
          icon: '#pause',
          title: 'Campaign paused'
        }
        break;
      case 5:
        return {
          style: 'danger',
          icon: '#alert',
          title: 'Integration error'
        }
        break;
      case 6:
        return {
          style: 'danger',
          icon: '#stopped',
          title: 'Campaign stopped'
        }
        break;
      case 7:
        return {
          style: 'success',
          icon: '#upload',
          title: 'File upload successful'
        }
        break;
      case 8:
        return {
          style: 'info',
          icon: '#sent',
          title: 'Daily Report sent'
        }
        break;

        case 9:
          return {
            style: 'danger',
            icon: '#remove-favorite',
            title: 'Invite Excepted'
          }
          break;

          case 10:
            return {
              style: 'success',
              icon: '#add-to-favorite',
              title: 'Campaign added to Favourite'
            }
            break;
            

      case 11:
        return {
          style: 'danger',
          icon: '#remove-favorite',
          title: 'Campaign removed from Favourite'
        }
        break;

        case 12:
          return {
            style: 'success',
            icon: '#add-to-favorite',
            title: 'Successfully Integrated'
          }
          break;
     

      default:
        return {
          style: '',
          icon: '',
          title: ''
        }
        break;
    }
  }

  getTime(dateString: string) {
    const date = new Date(dateString)
    return this.verifyNumberDigit(date.getHours()) + ':' + this.verifyNumberDigit(date.getMinutes())
  }

  verifyNumberDigit(num: number) {
    if (num <= 9) {
      return '0' + num
    } else {
      return num
    }
  }

}
