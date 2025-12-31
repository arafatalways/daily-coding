"use client";
import {
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  XIcon,
} from "react-share";

export default function SocialShare() {
  const shareUrl = "http://github.com";
  return (
    <div className="flex items-center gap-2">
      <span>Share: </span>
      <div>
        <FacebookShareButton url={shareUrl}>
          <FacebookIcon size={32} round />
        </FacebookShareButton>
      </div>
      <div>
        <TwitterShareButton url={shareUrl} title={"this is title"}>
          <XIcon size={32} round />
        </TwitterShareButton>
      </div>
      <div>
        <WhatsappShareButton url={shareUrl}>
          <WhatsappIcon size={32} round />
        </WhatsappShareButton>
      </div>
      <div>
        <LinkedinShareButton url={shareUrl}>
          <LinkedinIcon size={32} round />
        </LinkedinShareButton>
      </div>
    </div>
  );
}
