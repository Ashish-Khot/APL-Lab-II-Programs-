// import * as React from 'react';
// import Avatar from '@mui/material/Avatar';
// import AvatarGroup from '@mui/material/AvatarGroup';
// // import Box from '@mui/material/Box';
// import image1 from "../images/image1.jpg";
// import image2 from "../images/image2.jpg";
// import image3 from "../images/image3.jpg";
// import image4 from "../images/image4.jpg";
// import image5 from "../images/image5.jpg";


//  function AvatarGroups() {
//   return (

//     <div  style={{
//       display: "flex",
//       justifyContent: "center", 
//       alignItems: "center",      
//       marginTop:"7px",
//     }}>
    
//     <AvatarGroup max={4}>
//       <Avatar alt="Remy Sharp" src={image1} />
//       <Avatar alt="Travis Howard" src={image2} />
//       <Avatar alt="Cindy Baker" src={image3} />
//       <Avatar alt="Agnes Walker" src={image4}/>
//       <Avatar alt="Trevor Henderson" src={image5} />
//     </AvatarGroup>
    
//     </div>
//   );
// }

// export default AvatarGroups;

import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';

import image1 from "../images/image1.jpg";
import image2 from "../images/image2.jpg";
import image3 from "../images/image3.jpg";
import image4 from "../images/image4.jpg";
import image5 from "../images/image5.jpg";

function AvatarGroups() {
  const [open, setOpen] = React.useState(false);

  const avatars = [
    { name: "Remy Sharp", src: image1 },
    { name: "Travis Howard", src: image2 },
    { name: "Cindy Baker", src: image3 },
    { name: "Agnes Walker", src: image4 },
    { name: "Trevor Henderson", src: image5 },
  ];

  const visibleCount = 2; // how many avatars you want visible
  const visibleAvatars = avatars.slice(0, visibleCount);
  const hiddenAvatars = avatars.slice(visibleCount);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: 20,
    }}>
      <AvatarGroup>
        {visibleAvatars.map((a, index) => (
          <Avatar key={index} alt={a.name} src={a.src} />
        ))}

        {hiddenAvatars.length > 0 && (
          <Avatar
            onClick={() => setOpen(true)}
            style={{ cursor: "pointer", backgroundColor: "#9e9e9e" }}
          >
            +{hiddenAvatars.length}
          </Avatar>
        )}
      </AvatarGroup>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>More Avatars</DialogTitle>
        <DialogContent style={{ display: "flex", gap: 16, padding: 16, flexWrap: "wrap" }}>
          {hiddenAvatars.map((a, i) => (
            <Avatar key={i} alt={a.name} src={a.src} />
          ))}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AvatarGroups;
