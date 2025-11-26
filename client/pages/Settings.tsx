import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AppLayout from "../components/AppLayout";
import { typography } from "../lib/typography";

export default function Settings() {
  const [formData, setFormData] = useState({
    username: "Abdul Gafar Sonola",
    email: "email@example.com",
    jobTitle: "QA Engineer",
    companyName: "Testify",
    biography: "Hi there! 👋 I'm X-AE-A-19, an AI enthusiast and fitness aficionado. When I'm not crunching numbers or optimizing algorithms, you can find me hitting the gym.",
  });

  const maxBioLength = 500;
  const remainingChars = maxBioLength - formData.biography.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleCancel = () => {
    setFormData({
      username: "Abdul Gafar Sonola",
      email: "email@example.com",
      jobTitle: "QA Engineer",
      companyName: "Testify",
      biography: "Hi there! 👋 I'm X-AE-A-19, an AI enthusiast and fitness aficionado. When I'm not crunching numbers or optimizing algorithms, you can find me hitting the gym.",
    });
  };

  return (
    <AppLayout>
      <div className="flex flex-col bg-white min-h-screen">
        <div className="flex flex-col px-7 py-8 gap-7">
        <div className="flex flex-col gap-3">
          <h1 className="text-[#262626] text-2xl font-extrabold leading-[31.2px]">
            Settings
          </h1>
          <p className="text-[#A3A3A3] text-base font-medium leading-[24px]">
            Manage your account, team, and preferences
          </p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="bg-transparent border-b border-[#D3D5D7] rounded-none h-auto p-0 w-full justify-start gap-8">
            <TabsTrigger
              value="profile"
              className="bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-[#146C78] data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2 pb-4 text-base font-medium text-[#A3A3A3] data-[state=active]:text-[#146C78] flex items-center gap-3"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_368_139)">
                  <path
                    d="M1 8C1 9.85652 1.7375 11.637 3.05025 12.9497C4.36301 14.2625 6.14348 15 8 15C9.85652 15 11.637 14.2625 12.9497 12.9497C14.2625 11.637 15 9.85652 15 8C15 6.14348 14.2625 4.36301 12.9497 3.05025C11.637 1.7375 9.85652 1 8 1C6.14348 1 4.36301 1.7375 3.05025 3.05025C1.7375 4.36301 1 6.14348 1 8Z"
                    stroke="currentColor"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.3335 7.99967C4.3335 8.97214 4.7198 9.90477 5.40744 10.5924C6.09507 11.28 7.0277 11.6663 8.00016 11.6663C8.97262 11.6663 9.90525 11.28 10.5929 10.5924C11.2805 9.90477 11.6668 8.97214 11.6668 7.99967C11.6668 7.02721 11.2805 6.09458 10.5929 5.40695C9.90525 4.71932 8.97262 4.33301 8.00016 4.33301C7.0277 4.33301 6.09507 4.71932 5.40744 5.40695C4.7198 6.09458 4.3335 7.02721 4.3335 7.99967Z"
                    stroke="currentColor"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.4165 6.66695H14.8731M11.4165 9.33362H14.8731M1.12646 9.33362H4.58313M4.58313 6.66695H1.12646M6.66646 11.417V14.8736M9.33313 11.417V14.8736M6.66646 4.58362V1.12695M9.33313 4.58362V1.12695"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="account"
              className="bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-[#146C78] data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2 pb-4 text-base font-medium text-[#A3A3A3] data-[state=active]:text-[#146C78] flex items-center gap-3"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.33317 10.6663C3.75584 10.6663 1.6665 8.57701 1.6665 5.99967C1.6665 3.42234 3.75584 1.33301 6.33317 1.33301C8.9105 1.33301 10.9998 3.42234 10.9998 5.99967"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.6667 6H6V14.6667H14.6667V6Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
              </svg>
              Account
            </TabsTrigger>
            <TabsTrigger
              value="team"
              className="bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-[#146C78] data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2 pb-4 text-base font-medium text-[#A3A3A3] data-[state=active]:text-[#146C78] flex items-center gap-3"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.5 2.5H12.415V3.5H12.5C12.6326 3.5 12.7598 3.55268 12.8536 3.64645C12.9473 3.74021 13 3.86739 13 4V14C13 14.1326 12.9473 14.2598 12.8536 14.3536C12.7598 14.4473 12.6326 14.5 12.5 14.5H3.5C3.36739 14.5 3.24021 14.4473 3.14645 14.3536C3.05268 14.2598 3 14.1326 3 14V4C3 3.86739 3.05268 3.74021 3.14645 3.64645C3.24021 3.55268 3.36739 3.5 3.5 3.5H3.585V2.5H3.5C3.10218 2.5 2.72064 2.65804 2.43934 2.93934C2.15804 3.22064 2 3.60218 2 4V14C2 14.3978 2.15804 14.7794 2.43934 15.0607C2.72064 15.342 3.10218 15.5 3.5 15.5H12.5C12.8978 15.5 13.2794 15.342 13.5607 15.0607C13.842 14.7794 14 14.3978 14 14V4C14 3.60218 13.842 3.22064 13.5607 2.93934C13.2794 2.65804 12.8978 2.5 12.5 2.5Z"
                  fill="currentColor"
                />
                <path
                  d="M11.5 1.5H10V0H6V1.5H4.5V4.5H11.5V1.5ZM10.5 3.5H5.5V2.5H7V1H9V2.5H10.5V3.5Z"
                  fill="currentColor"
                />
                <path
                  d="M5 6.5H11V7.5H5V6.5ZM5 9H11V10H5V9ZM5 11.5H11V12.5H5V11.5Z"
                  fill="currentColor"
                />
              </svg>
              Team
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-0 pt-7">
            <form onSubmit={handleSubmit} className="max-w-[803px]">
              <div className="flex flex-col gap-6">
                <div className="border-b border-[#D3D5D7] pb-6">
                  <h2 className="text-[#262626] text-xl font-bold leading-7 tracking-[-0.2px] mb-1">
                    Your Profile
                  </h2>
                  <p className="text-[#404040] text-base font-normal leading-[25.6px]">
                    Please update your profile settings here
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-8">
                    <label className="w-[260px] text-[#262626] text-base font-bold leading-[22px] tracking-[-0.112px] pt-5">
                      Username
                    </label>
                    <Input
                      value={formData.username}
                      onChange={(e) =>
                        setFormData({ ...formData, username: e.target.value })
                      }
                      className="flex-1 h-auto px-5 py-5 rounded-xl border border-[#D3D5D7] text-[#737373] text-base font-medium leading-[24px]"
                    />
                  </div>

                  <div className="h-[1px] bg-[#D3D5D7]" />

                  <div className="flex items-start gap-8">
                    <label className="w-[260px] text-[#262626] text-base font-bold leading-[22px] tracking-[-0.112px] pt-5">
                      Phone Number
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="flex-1 h-auto px-5 py-5 rounded-xl border border-[#D3D5D7] text-[#737373] text-base font-medium leading-[24px]"
                    />
                  </div>

                  <div className="h-[1px] bg-[#D3D5D7]" />

                  <div className="flex items-start gap-8">
                    <label className="w-[260px] text-[#262626] text-base font-bold leading-[22px] tracking-[-0.112px] pt-5">
                      Job Title
                    </label>
                    <Input
                      value={formData.jobTitle}
                      onChange={(e) =>
                        setFormData({ ...formData, jobTitle: e.target.value })
                      }
                      className="flex-1 h-auto px-5 py-5 rounded-xl border border-[#D3D5D7] text-[#737373] text-base font-medium leading-[24px]"
                    />
                  </div>

                  <div className="h-[1px] bg-[#D3D5D7]" />

                  <div className="flex items-start gap-8">
                    <label className="w-[260px] text-[#262626] text-base font-bold leading-[22px] tracking-[-0.112px] pt-5">
                      Company Name
                    </label>
                    <Input
                      value={formData.companyName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          companyName: e.target.value,
                        })
                      }
                      className="flex-1 h-auto px-5 py-5 rounded-xl border border-[#D3D5D7] text-[#737373] text-base font-medium leading-[24px]"
                    />
                  </div>

                  <div className="h-[1px] bg-[#D3D5D7]" />

                  <div className="flex items-start gap-8">
                    <label className="w-[260px] text-[#262626] text-base font-bold leading-[22px] tracking-[-0.112px] pt-5">
                      Biography
                    </label>
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="relative">
                        <Textarea
                          value={formData.biography}
                          onChange={(e) => {
                            if (e.target.value.length <= maxBioLength) {
                              setFormData({
                                ...formData,
                                biography: e.target.value,
                              });
                            }
                          }}
                          maxLength={maxBioLength}
                          className="min-h-[200px] px-3 py-3 rounded-3xl border border-[#D3D5D7] text-[#404040] text-base font-normal leading-[25.6px] resize-none"
                        />
                        <div className="flex items-center justify-between mt-2 px-3">
                          <span className="text-[#A3A3A3] text-xs font-medium leading-4 tracking-[-0.06px]">
                            {remainingChars} characters remaining
                          </span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.5306 8.53016L8.5306 13.5302C8.46083 13.5999 8.37801 13.6553 8.28686 13.693C8.19571 13.7308 8.09801 13.7502 7.99935 13.7502C7.90069 13.7502 7.80299 13.7308 7.71184 13.693C7.62069 13.6553 7.53786 13.5999 7.4681 13.5302C7.39833 13.4604 7.34299 13.3776 7.30524 13.2864C7.26748 13.1953 7.24805 13.0976 7.24805 12.9989C7.24805 12.9002 7.26748 12.8026 7.30524 12.7114C7.34299 12.6202 7.39833 12.5374 7.4681 12.4677L12.4681 7.46766C12.5379 7.3979 12.6207 7.34256 12.7118 7.3048C12.803 7.26704 12.9007 7.24761 12.9993 7.24761C13.098 7.24761 13.1957 7.26704 13.2869 7.3048C13.378 7.34256 13.4608 7.3979 13.5306 7.46766C13.6004 7.53743 13.6557 7.62025 13.6935 7.7114C13.7312 7.80255 13.7506 7.90025 13.7506 7.99891C13.7506 8.09757 13.7312 8.19527 13.6935 8.28642C13.6557 8.37757 13.6004 8.4604 13.5306 8.53016ZM12.5306 1.96766C12.4609 1.89774 12.3781 1.84226 12.287 1.80441C12.1958 1.76656 12.0981 1.74707 11.9993 1.74707C11.9006 1.74707 11.8029 1.76656 11.7117 1.80441C11.6206 1.84226 11.5378 1.89774 11.4681 1.96766L1.9681 11.4677C1.8272 11.6086 1.74805 11.7997 1.74805 11.9989C1.74805 12.1982 1.8272 12.3893 1.9681 12.5302C2.10899 12.6711 2.30009 12.7502 2.49935 12.7502C2.69861 12.7502 2.8897 12.6711 3.0306 12.5302L12.5306 3.03016C12.6003 2.96051 12.6556 2.87779 12.6934 2.78674C12.7311 2.69569 12.7506 2.5981 12.7506 2.49954C12.7506 2.40098 12.7311 2.30338 12.6934 2.21233C12.6556 2.12128 12.6003 2.03857 12.5306 1.96891V1.96766Z"
                              fill="#A3A3A3"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#D3D5D7] pt-6 flex justify-end gap-2">
                  <Button
                    type="button"
                    onClick={handleCancel}
                    variant="outline"
                    className="px-4 py-2.5 rounded-full border border-[#A3A3A3] text-[#404040] text-sm font-bold leading-5 tracking-[-0.084px] hover:bg-[#F9F9F9]"
                  >
                    Cancel
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M16.2882 14.962C16.4644 15.1381 16.5633 15.377 16.5633 15.626C16.5633 15.8751 16.4644 16.114 16.2882 16.2901C16.1121 16.4662 15.8733 16.5652 15.6242 16.5652C15.3751 16.5652 15.1362 16.4662 14.9601 16.2901L9.99997 11.3284L5.03825 16.2885C4.86213 16.4647 4.62326 16.5636 4.37418 16.5636C4.12511 16.5636 3.88624 16.4647 3.71012 16.2885C3.534 16.1124 3.43506 15.8736 3.43506 15.6245C3.43506 15.3754 3.534 15.1365 3.71012 14.9604L8.67184 10.0003L3.71168 5.03854C3.53556 4.86242 3.43662 4.62355 3.43662 4.37448C3.43662 4.12541 3.53556 3.88654 3.71168 3.71042C3.8878 3.53429 4.12668 3.43535 4.37575 3.43535C4.62482 3.43535 4.86369 3.53429 5.03981 3.71042L9.99997 8.67213L14.9617 3.70963C15.1378 3.53351 15.3767 3.43457 15.6257 3.43457C15.8748 3.43457 16.1137 3.53351 16.2898 3.70963C16.4659 3.88575 16.5649 4.12462 16.5649 4.3737C16.5649 4.62277 16.4659 4.86164 16.2898 5.03776L11.3281 10.0003L16.2882 14.962Z"
                        fill="#404040"
                      />
                    </svg>
                  </Button>
                  <Button
                    type="submit"
                    className="px-4 py-2.5 rounded-full bg-[#146C78] text-white text-sm font-bold leading-5 tracking-[-0.084px] hover:bg-[#105660]"
                  >
                    Save
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18.1632 6.28815L8.16325 16.2882C8.07615 16.3756 7.97266 16.4449 7.8587 16.4922C7.74475 16.5395 7.62257 16.5639 7.49918 16.5639C7.3758 16.5639 7.25362 16.5395 7.13967 16.4922C7.02571 16.4449 6.92222 16.3756 6.83512 16.2882L2.46012 11.9132C2.37292 11.8259 2.30374 11.7224 2.25655 11.6085C2.20935 11.4945 2.18506 11.3724 2.18506 11.2491C2.18506 11.1258 2.20935 11.0036 2.25655 10.8897C2.30374 10.7758 2.37292 10.6722 2.46012 10.585C2.54733 10.4978 2.65086 10.4286 2.7648 10.3814C2.87874 10.3343 3.00086 10.31 3.12418 10.31C3.24751 10.31 3.36963 10.3343 3.48357 10.3814C3.59751 10.4286 3.70104 10.4978 3.78825 10.585L7.49997 14.2967L16.8367 4.96159C17.0128 4.78547 17.2517 4.68652 17.5007 4.68652C17.7498 4.68652 17.9887 4.78547 18.1648 4.96159C18.3409 5.13771 18.4399 5.37658 18.4399 5.62565C18.4399 5.87472 18.3409 6.11359 18.1648 6.28971L18.1632 6.28815Z"
                        fill="white"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="account" className="mt-0 pt-7">
            <div className="max-w-[803px] text-center py-20">
              <p className="text-[#737373] text-base">
                Account settings coming soon...
              </p>
            </div>
          </TabsContent>

          <TabsContent value="team" className="mt-0 pt-7">
            <div className="max-w-[803px]">
              <div className="flex flex-col gap-6">
                <div className="border-b border-[#D3D5D7] pb-6">
                  <h2 className="text-[#262626] text-xl font-bold leading-7 tracking-[-0.2px] mb-1">
                    Team Members
                  </h2>
                  <p className="text-[#404040] text-base font-normal leading-[25.6px]">
                    Manage your team members and their roles
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  {[1, 2, 3].map((member) => (
                    <div
                      key={member}
                      className="flex items-center justify-between p-5 border border-[#D3D5D7] rounded-xl"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-[57px] h-[57px] flex items-center justify-center border border-[#A3A3A3] rounded-full p-0.5">
                          <div className="w-full h-full flex items-center justify-center bg-[#E8F1F2] rounded-full">
                            <span className="text-[#105660] text-base font-semibold">
                              A
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className="text-[#404040] text-xl font-semibold leading-7">
                            Abdul Gafar Sonola
                          </h3>
                          <p className="text-[#A3A3A3] text-base font-medium leading-6">
                            gasland@gmai.com
                          </p>
                        </div>
                      </div>
                      <div className="px-3 py-3 bg-[#E8F1F2] rounded-lg">
                        <span className="text-[#404040] text-base font-medium leading-6">
                          Owner
                        </span>
                      </div>
                    </div>
                  ))}

                  <div className="h-[1px] bg-[#D3D5D7]" />
                </div>

                <div className="border-t border-[#D3D5D7] pt-6 flex justify-end">
                  <Button className="px-4 py-2.5 rounded-full bg-[#146C78] text-white text-sm font-bold leading-5 tracking-[-0.084px] hover:bg-[#105660]">
                    Save
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18.1632 6.28815L8.16325 16.2882C8.07615 16.3756 7.97266 16.4449 7.8587 16.4922C7.74475 16.5395 7.62257 16.5639 7.49918 16.5639C7.3758 16.5639 7.25362 16.5395 7.13967 16.4922C7.02571 16.4449 6.92222 16.3756 6.83512 16.2882L2.46012 11.9132C2.37292 11.8259 2.30374 11.7224 2.25655 11.6085C2.20935 11.4945 2.18506 11.3724 2.18506 11.2491C2.18506 11.1258 2.20935 11.0036 2.25655 10.8897C2.30374 10.7758 2.37292 10.6722 2.46012 10.585C2.54733 10.4978 2.65086 10.4286 2.7648 10.3814C2.87874 10.3343 3.00086 10.31 3.12418 10.31C3.24751 10.31 3.36963 10.3343 3.48357 10.3814C3.59751 10.4286 3.70104 10.4978 3.78825 10.585L7.49997 14.2967L16.8367 4.96159C17.0128 4.78547 17.2517 4.68652 17.5007 4.68652C17.7498 4.68652 17.9887 4.78547 18.1648 4.96159C18.3409 5.13771 18.4399 5.37658 18.4399 5.62565C18.4399 5.87472 18.3409 6.11359 18.1648 6.28971L18.1632 6.28815Z"
                        fill="white"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        </div>
      </div>
    </AppLayout>
  );
}
