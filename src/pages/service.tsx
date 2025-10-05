// src/pages/Service.tsx
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

const Service: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Service</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent fullscreen className="ion-padding">
      <h2>Welcome to Service Page</h2>
      <p>This is a new page we added.</p>
    </IonContent>
  </IonPage>
);

export default Service;
