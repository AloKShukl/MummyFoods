package com.mummyfoods.service.impl;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import com.mummyfoods.entity.Address;
import com.mummyfoods.dto.AddressRequest;
import com.mummyfoods.dto.AddressResponse;
import com.mummyfoods.entity.User;
import com.mummyfoods.repository.AddressRepository;
import com.mummyfoods.repository.UserRepository;
import com.mummyfoods.service.AddressService;

@Service
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    public AddressServiceImpl(AddressRepository addressRepository,
                              UserRepository userRepository) {
        this.addressRepository = addressRepository;
        this.userRepository = userRepository;
    }

    private User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    public AddressResponse addAddress(AddressRequest request) {

        User user = getLoggedInUser();

        Address address = new Address();

        address.setFullName(request.getFullName());
        address.setMobileNumber(request.getMobileNumber());
        address.setAddressLine(request.getAddressLine());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPincode(request.getPincode());
        address.setUser(user);

        Address savedAddress = addressRepository.save(address);

        AddressResponse response = new AddressResponse();

        response.setId(savedAddress.getId());
        response.setFullName(savedAddress.getFullName());
        response.setMobileNumber(savedAddress.getMobileNumber());
        response.setAddressLine(savedAddress.getAddressLine());
        response.setCity(savedAddress.getCity());
        response.setState(savedAddress.getState());
        response.setPincode(savedAddress.getPincode());

        return response;
    }

    @Override
    public List<AddressResponse> getMyAddresses() {

        User user = getLoggedInUser();

        List<Address> addresses = addressRepository.findByUserId(user.getId());

        List<AddressResponse> responseList = new ArrayList<>();

        for (Address address : addresses) {

            AddressResponse response = new AddressResponse();

            response.setId(address.getId());
            response.setFullName(address.getFullName());
            response.setMobileNumber(address.getMobileNumber());
            response.setAddressLine(address.getAddressLine());
            response.setCity(address.getCity());
            response.setState(address.getState());
            response.setPincode(address.getPincode());

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public AddressResponse getAddressById(Long addressId) {

        User user = getLoggedInUser();

        Address address = addressRepository
                .findByIdAndUserId(addressId, user.getId())
                .orElseThrow(() -> new RuntimeException("Address not found"));

        AddressResponse response = new AddressResponse();

        response.setId(address.getId());
        response.setFullName(address.getFullName());
        response.setMobileNumber(address.getMobileNumber());
        response.setAddressLine(address.getAddressLine());
        response.setCity(address.getCity());
        response.setState(address.getState());
        response.setPincode(address.getPincode());

        return response;
    }

    @Override
    public AddressResponse updateAddress(Long addressId, AddressRequest request) {

        User user = getLoggedInUser();

        Address address = addressRepository
                .findByIdAndUserId(addressId, user.getId())
                .orElseThrow(() -> new RuntimeException("Address not found"));

        address.setFullName(request.getFullName());
        address.setMobileNumber(request.getMobileNumber());
        address.setAddressLine(request.getAddressLine());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPincode(request.getPincode());

        Address updatedAddress = addressRepository.save(address);

        AddressResponse response = new AddressResponse();

        response.setId(updatedAddress.getId());
        response.setFullName(updatedAddress.getFullName());
        response.setMobileNumber(updatedAddress.getMobileNumber());
        response.setAddressLine(updatedAddress.getAddressLine());
        response.setCity(updatedAddress.getCity());
        response.setState(updatedAddress.getState());
        response.setPincode(updatedAddress.getPincode());

        return response;
    }

    @Override
    public void deleteAddress(Long addressId) {

        User user = getLoggedInUser();

        Address address = addressRepository
                .findByIdAndUserId(addressId, user.getId())
                .orElseThrow(() -> new RuntimeException("Address not found"));

        addressRepository.delete(address);
    }
}